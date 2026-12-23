import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type WindowWithIdle = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

const RotatingGlobe = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const browserWindow = window as WindowWithIdle;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let initialized = false;
    let visible = true;
    let animationFrame = 0;
    let idleTask = 0;
    let cleanupThree: (() => void) | undefined;

    const initialize = () => {
      if (initialized || disposed) return;
      initialized = true;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.z = 3.15;

      let renderer: THREE.WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: window.innerWidth > 640,
        powerPreference: window.innerWidth < 768 ? 'low-power' : 'high-performance',
      }); } catch { setFallback(true); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const globe = new THREE.Group();
      globe.rotation.x = -0.12;
      globe.rotation.y = -0.75;
      scene.add(globe);

      const sphereGeometry = new THREE.SphereGeometry(1, 42, 42);
      const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x0a1830,
        transparent: true,
        opacity: 0.78,
      });
      globe.add(new THREE.Mesh(sphereGeometry, sphereMaterial));

      const wireMaterial = new THREE.MeshBasicMaterial({
        color: 0x78a9ff,
        wireframe: true,
        transparent: true,
        opacity: 0.018,
      });
      globe.add(new THREE.Mesh(sphereGeometry, wireMaterial));

      const atmosphereGeometry = new THREE.SphereGeometry(1.045, 36, 36);
      const atmosphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x4f8de8,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.12,
      });
      globe.add(new THREE.Mesh(atmosphereGeometry, atmosphereMaterial));

      const toVector = (latitude: number, longitude: number, radius = 1.012) => {
        const phi = (90 - latitude) * (Math.PI / 180);
        const theta = (longitude + 180) * (Math.PI / 180);
        return new THREE.Vector3(
          -radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        );
      };

      const inEllipse = (lon: number, lat: number, cx: number, cy: number, rx: number, ry: number, rotation = 0) => {
        const radians = rotation * Math.PI / 180;
        const x = lon - cx;
        const y = lat - cy;
        const rotatedX = x * Math.cos(radians) + y * Math.sin(radians);
        const rotatedY = -x * Math.sin(radians) + y * Math.cos(radians);
        return (rotatedX * rotatedX) / (rx * rx) + (rotatedY * rotatedY) / (ry * ry) <= 1;
      };

      const isLand = (lat: number, lon: number) =>
        inEllipse(lon, lat, -104, 46, 43, 25, -10) ||
        inEllipse(lon, lat, -88, 18, 13, 22, 18) ||
        inEllipse(lon, lat, -61, -17, 20, 36, -8) ||
        inEllipse(lon, lat, -42, 73, 17, 11, 8) ||
        inEllipse(lon, lat, 12, 50, 27, 15, -6) ||
        inEllipse(lon, lat, 20, 5, 25, 35, 2) ||
        inEllipse(lon, lat, 80, 44, 57, 27, 3) ||
        inEllipse(lon, lat, 78, 19, 13, 18, -18) ||
        inEllipse(lon, lat, 117, 4, 24, 15, 8) ||
        inEllipse(lon, lat, 135, -25, 20, 13, 8);

      const landPositions: number[] = [];
      const samples = window.innerWidth < 640 ? 1250 : 2600;
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let index = 0; index < samples; index += 1) {
        const y = 1 - (index / (samples - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = golden * index;
        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        const lat = Math.asin(y) * 180 / Math.PI;
        const lon = Math.atan2(z, -x) * 180 / Math.PI;
        if (!isLand(lat, lon)) continue;
        landPositions.push(x * 1.018, y * 1.018, z * 1.018);
      }

      const landGeometry = new THREE.BufferGeometry();
      landGeometry.setAttribute('position', new THREE.Float32BufferAttribute(landPositions, 3));
      const landMaterial = new THREE.PointsMaterial({
        color: 0x6fa5ff,
        size: window.innerWidth < 640 ? 0.019 : 0.015,
        transparent: true,
        opacity: 0.82,
        sizeAttenuation: true,
      });
      globe.add(new THREE.Points(landGeometry, landMaterial));

      const gridMaterial = new THREE.LineBasicMaterial({
        color: 0x6fa5ff,
        transparent: true,
        opacity: 0.055,
      });

      [-60, -30, 0, 30, 60].forEach((latitude) => {
        const points = Array.from({ length: 97 }, (_, index) => toVector(latitude, -180 + index * 3.75, 1.006));
        globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial));
      });

      for (let longitude = -150; longitude <= 180; longitude += 30) {
        const points = Array.from({ length: 49 }, (_, index) => toVector(-90 + index * 3.75, longitude, 1.006));
        globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial));
      }

      const beirut: [number, number] = [33.8938, 35.5018];
      const destinations: Array<[number, number]> = [
        [25.2048, 55.2708],
        [40.7128, -74.0060], // New York
        [31.9539, 35.9106], // Amman
        [48.8566, 2.3522], // Paris
        [51.5072, -0.1276],
        [43.6532, -79.3832],
        [-33.8688, 151.2093],
      ];

      const arcMaterials: InstanceType<typeof THREE.LineBasicMaterial>[] = [];
      const arcCurves: InstanceType<typeof THREE.QuadraticBezierCurve3>[] = [];
      const routePulses: InstanceType<typeof THREE.Mesh>[] = [];
      const pulseGeometry = new THREE.SphereGeometry(0.018, 8, 8);
      const pulseMaterial = new THREE.MeshBasicMaterial({
        color: 0xb9e8ff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      destinations.forEach((destination, index) => {
        const start = toVector(beirut[0], beirut[1], 1.03);
        const end = toVector(destination[0], destination[1], 1.03);
        const middle = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.28);
        const curve = new THREE.QuadraticBezierCurve3(start, middle, end);
        arcCurves.push(curve);
        const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(42));
        const material = new THREE.LineBasicMaterial({
          color: index % 2 === 0 ? 0x6fa5ff : 0xff7b57,
          transparent: true,
          opacity: 0.65,
        });
        arcMaterials.push(material);
        globe.add(new THREE.Line(geometry, material));

        const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
        pulse.position.copy(curve.getPoint(index / destinations.length));
        routePulses.push(pulse);
        globe.add(pulse);
      });

      const markerGeometry = new THREE.SphereGeometry(0.025, 10, 10);
      const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xff7b57 });
      const beirutMarker = new THREE.Mesh(markerGeometry, markerMaterial);
      beirutMarker.position.copy(toVector(beirut[0], beirut[1], 1.035));
      globe.add(beirutMarker);

      const labelCanvas = document.createElement('canvas');
      labelCanvas.width = 512;
      labelCanvas.height = 150;
      const labelContext = labelCanvas.getContext('2d');
      if (labelContext) {
        labelContext.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
        labelContext.fillStyle = 'rgba(7, 14, 29, 0.92)';
        labelContext.strokeStyle = 'rgba(116, 224, 186, 0.9)';
        labelContext.lineWidth = 5;
        labelContext.beginPath();
        if (typeof labelContext.roundRect === 'function') labelContext.roundRect(8, 8, 496, 134, 67);
        else labelContext.rect(8, 8, 496, 134);
        labelContext.fill();
        labelContext.stroke();
        labelContext.fillStyle = '#74e0ba';
        labelContext.beginPath();
        labelContext.arc(62, 75, 12, 0, Math.PI * 2);
        labelContext.fill();
        labelContext.fillStyle = '#f7fbff';
        labelContext.font = '700 62px Arial, sans-serif';
        labelContext.letterSpacing = '8px';
        labelContext.fillText('A TECH', 100, 97);
      }
      const labelTexture = new THREE.CanvasTexture(labelCanvas);
      labelTexture.colorSpace = THREE.SRGBColorSpace;
      labelTexture.minFilter = THREE.LinearFilter;
      const labelMaterial = new THREE.SpriteMaterial({
        map: labelTexture,
        transparent: true,
        depthTest: true,
        depthWrite: false,
      });
      const atechLabel = new THREE.Sprite(labelMaterial);
      atechLabel.position.copy(toVector(beirut[0] + 4, beirut[1], 1.16));
      atechLabel.scale.set(0.62, 0.18, 1);
      globe.add(atechLabel);

      const labelStemMaterial = new THREE.LineBasicMaterial({ color: 0x74e0ba, transparent: true, opacity: 0.75 });
      const labelStem = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          toVector(beirut[0], beirut[1], 1.04),
          toVector(beirut[0] + 4, beirut[1], 1.13),
        ]),
        labelStemMaterial,
      );
      globe.add(labelStem);

      const pointMaterial = new THREE.MeshBasicMaterial({ color: 0x74e0ba });
      destinations.forEach(([lat, lon]) => {
        const marker = new THREE.Mesh(markerGeometry, pointMaterial);
        marker.scale.setScalar(0.62);
        marker.position.copy(toVector(lat, lon, 1.03));
        globe.add(marker);
      });

      let dragging = false;
      let previousX = 0;
      let targetRotation = globe.rotation.y;
      let currentRotation = globe.rotation.y;
      let lastTime = performance.now();

      const resize = () => {
        const rect = host.getBoundingClientRect();
        const size = Math.max(rect.width, 1);
        renderer.setSize(size, size, false);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
      };
      resize();

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        previousX = event.clientX;
        try { canvas.setPointerCapture(event.pointerId); } catch { /* Older touch browsers */ }
      };
      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return;
        targetRotation += (event.clientX - previousX) * 0.006;
        previousX = event.clientX;
      };
      const onPointerUp = (event: PointerEvent) => {
        dragging = false;
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      };
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);

      const render = (time: number) => {
        if (disposed) return;
        const delta = Math.min((time - lastTime) / 1000, 0.05);
        lastTime = time;

        if (visible && document.visibilityState === 'visible') {
          if (!dragging && !reducedMotion) targetRotation += delta * 0.09;
          currentRotation += (targetRotation - currentRotation) * 0.08;
          globe.rotation.y = currentRotation;
          beirutMarker.scale.setScalar(1 + Math.sin(time * 0.003) * 0.18);
          routePulses.forEach((pulse, index) => {
            const progress = (time * 0.00012 + index * 0.24) % 1;
            pulse.position.copy(arcCurves[index].getPoint(progress));
            pulse.scale.setScalar(0.78 + Math.sin(time * 0.006 + index) * 0.22);
          });
          arcMaterials.forEach((material, index) => {
            material.opacity = 0.34 + Math.sin(time * 0.0018 + index * 0.8) * 0.12;
          });
          atechLabel.material.opacity = 0.86 + Math.sin(time * 0.0025) * 0.12;
          renderer.render(scene, camera);
        }
        animationFrame = window.requestAnimationFrame(render);
      };
      animationFrame = window.requestAnimationFrame(render);
      setReady(true);

      cleanupThree = () => {
        resizeObserver.disconnect();
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        window.cancelAnimationFrame(animationFrame);
        globe.traverse((object) => {
          if ('geometry' in object) (object.geometry as { dispose: () => void }).dispose();
        });
        [sphereMaterial, wireMaterial, atmosphereMaterial, landMaterial, gridMaterial, markerMaterial, pointMaterial, pulseMaterial, labelMaterial, labelStemMaterial, ...arcMaterials].forEach((material) => material.dispose());
        labelTexture.dispose();
        renderer.dispose();
      };
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.isIntersecting && !initialized) {
        if (browserWindow.requestIdleCallback) {
          idleTask = browserWindow.requestIdleCallback(() => void initialize(), { timeout: 800 });
        } else {
          idleTask = window.setTimeout(() => void initialize(), 0);
        }
      }
    }, { rootMargin: '180px' });
    intersectionObserver.observe(host);

    return () => {
      disposed = true;
      intersectionObserver.disconnect();
      if (browserWindow.cancelIdleCallback && idleTask) browserWindow.cancelIdleCallback(idleTask);
      else if (idleTask) window.clearTimeout(idleTask);
      cleanupThree?.();
    };
  }, []);

  return (
    <div ref={hostRef} className="relative aspect-square w-full" aria-label="Interactive Three.js Earth showing A TECH in Beirut and worldwide delivery">
      <div className="absolute inset-[10%] rounded-full border border-primary/15 bg-primary/[0.035] shadow-[0_0_100px_hsl(216_100%_68%/0.12)]" aria-hidden="true" />
      <div className={`absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_35%_30%,hsl(216_100%_68%/0.16),hsl(222_47%_7%/0.15)_55%,transparent_72%)] transition-opacity duration-500 ${ready ? 'opacity-0' : 'opacity-100'}`} aria-hidden="true" />
      {fallback && <div className="absolute inset-[12%] overflow-hidden rounded-full border border-primary/40 bg-[#0a1830] cursor-grab touch-pan-y" onPointerMove={event => { if (event.buttons || event.pointerType === 'touch') setAngle(a => a + event.movementX); }}>
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#78a9ff" opacity=".4">
            {[25,55,85].map(rx => <ellipse key={rx} cx="100" cy="100" rx={rx} ry="98" transform={'rotate('+angle+' 100 100)'}/>)}
            {[40,70,100,130,160].map(y => <ellipse key={y} cx="100" cy={y} rx={Math.sqrt(9801-(y-100)**2)} ry="12"/>)}
          </g>
          <g fill="#74e0ba" opacity=".85" transform={'rotate('+angle+' 100 100)'}>
            <path d="M25 55L49 32 76 42 81 63 65 78 53 102 38 83Z M67 106L88 111 91 132 76 169 66 144Z M99 55L124 34 163 47 178 69 151 91 126 77 119 100 99 85Z M103 92L129 99 125 128 111 151 99 125Z M149 137L173 130 181 149 157 159Z"/>
          </g>
          <g fill="none" stroke="#78a9ff" strokeWidth="1" opacity=".65"><path d="M123 79 Q85 20 53 62 M123 79 Q110 40 108 58 M123 79 Q136 68 124 83"/></g><g fill="#74e0ba"><circle cx="53" cy="62" r="2"/><circle cx="108" cy="58" r="2"/><circle cx="124" cy="83" r="2"/></g><circle cx="123" cy="79" r="4" fill="#ff7b57"/>
        </svg>
      </div>}
      <canvas ref={canvasRef} className={fallback ? "invisible relative h-full w-full pointer-events-none" : "relative h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"} />
      <div className="pointer-events-none absolute left-[10%] top-[22%] rounded-full border border-secondary/30 bg-background/85 px-3 py-2 text-xs font-semibold text-secondary shadow-xl backdrop-blur">
        Beirut · A TECH
      </div>
      <div className="pointer-events-none absolute bottom-[8%] right-[4%] max-w-[180px] rounded-xl border border-white/10 bg-card/85 p-2">
        <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Remote delivery</p>
        <p className="mt-1 text-xs font-semibold text-foreground">USA · Jordan · France</p>
        <p className="text-xs text-muted-foreground">And worldwide</p>
      </div>
    </div>
  );
};

export default RotatingGlobe;
