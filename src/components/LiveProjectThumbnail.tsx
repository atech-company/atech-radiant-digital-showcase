import { useEffect, useMemo, useRef, useState } from 'react';
import { MonitorUp } from 'lucide-react';
import { cn } from '@/lib/utils';

type LiveProjectThumbnailProps = {
  title: string;
  websiteUrl?: string;
  cover?: string;
  className?: string;
};

const PREVIEW_WIDTH = 1280;
const PREVIEW_HEIGHT = 800;
const REFRESH_INTERVAL = 5 * 60 * 1000;
const PREVIEW_PALETTES = [
  ['#0f1830', '#5968f2', '#72d5ff'],
  ['#18152b', '#b765d4', '#f3a6c4'],
  ['#102122', '#28a686', '#a7edc9'],
  ['#231815', '#dc704a', '#f7c56d'],
] as const;

const normalizeUrl = (value?: string) => {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const LiveProjectThumbnail = ({ title, websiteUrl, cover, className }: LiveProjectThumbnailProps) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [previewActive, setPreviewActive] = useState(false);
  const [frame, setFrame] = useState({ scale: 0.25, x: 0, y: 0 });
  const [refreshVersion, setRefreshVersion] = useState(0);
  const previewUrl = useMemo(() => normalizeUrl(websiteUrl), [websiteUrl]);
  const palette = useMemo(() => {
    const index = Array.from(title).reduce((total, character) => total + character.charCodeAt(0), 0) % PREVIEW_PALETTES.length;
    return PREVIEW_PALETTES[index];
  }, [title]);

  useEffect(() => {
    if (previewActive && previewUrl) setShouldLoad(true);
  }, [previewActive, previewUrl]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateFrame = () => {
      const { width, height } = stage.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const scale = Math.max(width / PREVIEW_WIDTH, height / PREVIEW_HEIGHT);
      setFrame({
        scale,
        x: (width - PREVIEW_WIDTH * scale) / 2,
        y: (height - PREVIEW_HEIGHT * scale) / 2,
      });
    };
    updateFrame();

    const observer = new ResizeObserver(updateFrame);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [cover, shouldLoad]);

  useEffect(() => {
    if (!shouldLoad || !previewUrl) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setLoaded(false);
        setRefreshVersion((version) => version + 1);
      }
    }, REFRESH_INTERVAL);
    return () => window.clearInterval(interval);
  }, [previewUrl, shouldLoad]);

  const livePreview = previewUrl && shouldLoad ? (
    <iframe
      key={refreshVersion}
      src={previewUrl}
      title={`${title} live website preview`}
      className={cn('pointer-events-none absolute left-0 top-0 border-0 bg-white transition-opacity duration-300', previewActive && loaded ? 'opacity-100' : 'opacity-0')}
      style={{
        width: `${PREVIEW_WIDTH}px`,
        height: `${PREVIEW_HEIGHT}px`,
        transform: `translate(${frame.x}px, ${frame.y}px) scale(${frame.scale})`,
        transformOrigin: 'top left',
      }}
      loading="lazy"
      sandbox="allow-scripts allow-same-origin allow-forms"
      referrerPolicy="strict-origin-when-cross-origin"
      tabIndex={-1}
      aria-hidden="true"
      onLoad={() => setLoaded(true)}
    />
  ) : null;

  return (
    <div
      className={cn('relative aspect-[16/10] overflow-hidden bg-[#edf0f5]', className)}
      aria-label={previewUrl ? `Live preview of ${title}` : `Preview image of ${title}`}
      onMouseEnter={() => setPreviewActive(true)}
      onMouseLeave={() => setPreviewActive(false)}
      onFocusCapture={() => setPreviewActive(true)}
      onBlurCapture={() => setPreviewActive(false)}
    >
      {cover ? (
        <div ref={stageRef} className="absolute inset-0 overflow-hidden">
          <img
            src={cover}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
          {livePreview}
        </div>
      ) : (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ background: `radial-gradient(circle at 78% 22%, ${palette[2]}55, transparent 30%), linear-gradient(135deg, ${palette[0]}, ${palette[1]} 115%)` }}
        >
          <div className="absolute -bottom-16 -right-8 h-56 w-56 rounded-full border border-white/15 bg-white/[0.05]" />
          <div className="absolute -bottom-8 right-24 h-32 w-32 rounded-full border border-white/10" />
          <div className="absolute inset-x-[9%] bottom-[10%] top-[18%] overflow-hidden rounded-t-2xl border border-white/15 bg-[#0b1020]/85 shadow-2xl">
            <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
              <span className="h-2 w-2 rounded-full bg-[#f0a6b7]" />
              <span className="h-2 w-2 rounded-full bg-[#f7c56d]" />
              <span className="h-2 w-2 rounded-full bg-[#72d5ff]" />
              <span className="ml-3 h-2 w-2/5 rounded-full bg-white/10" />
            </div>
            <div ref={stageRef} className="relative h-[calc(100%_-_2rem)] overflow-hidden">
              <div className="grid h-full grid-cols-[1.15fr_0.85fr] gap-4 p-5">
                <div className="flex flex-col justify-center">
                  <span className="h-2 w-14 rounded-full" style={{ backgroundColor: palette[2] }} />
                  <p className="mt-3 max-w-[15rem] text-lg font-semibold leading-tight text-white sm:text-xl">{title}</p>
                  <span className="mt-4 h-2 w-4/5 rounded-full bg-white/10" />
                  <span className="mt-2 h-2 w-3/5 rounded-full bg-white/10" />
                </div>
                <div className="relative flex items-center justify-center">
                  <div className="h-20 w-full rounded-xl border border-white/10 bg-white/[0.07] shadow-inner" />
                  <div className="absolute bottom-3 right-2 h-12 w-3/4 rounded-lg border border-white/10 bg-white/[0.09] backdrop-blur" />
                </div>
              </div>
              {livePreview}
            </div>
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3">
        <span className={cn(
          'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md',
          previewUrl
            ? 'border-accent/25 bg-background/85 text-accent'
            : 'border-white/15 bg-background/75 text-foreground'
        )}>
          <MonitorUp className="h-3.5 w-3.5" />
          {previewUrl ? 'Live website' : 'Project preview'}
        </span>
        {previewUrl && (
          <span className="rounded-full border border-white/15 bg-background/80 px-2.5 py-1 text-[11px] text-muted-foreground shadow-sm backdrop-blur-md">
            {previewActive ? 'Live now' : 'Hover to preview'}
          </span>
        )}
      </div>

      {previewUrl && previewActive && !loaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-full border border-white/15 bg-background/55 p-2 shadow-lg backdrop-blur-md">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-primary" />
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveProjectThumbnail;
