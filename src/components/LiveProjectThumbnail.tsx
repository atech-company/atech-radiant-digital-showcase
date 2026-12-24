import { useEffect, useMemo, useRef, useState } from 'react';
import { MonitorUp } from 'lucide-react';
import { cn } from '@/lib/utils';

type LiveProjectThumbnailProps = {
  title: string;
  websiteUrl?: string;
  cover?: string;
  className?: string;
  enableLiveFrame?: boolean;
};

const PREVIEW_WIDTH = 1280;
const PREVIEW_HEIGHT = 800;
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

const LiveProjectThumbnail = ({ title, websiteUrl, cover, className, enableLiveFrame = false }: LiveProjectThumbnailProps) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [frame, setFrame] = useState({ scale: 0.25, x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const previewUrl = useMemo(() => normalizeUrl(websiteUrl), [websiteUrl]);
  const palette = useMemo(() => {
    const index = Array.from(title).reduce((total, character) => total + character.charCodeAt(0), 0) % PREVIEW_PALETTES.length;
    return PREVIEW_PALETTES[index];
  }, [title]);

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
  }, [cover]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || (cover && !enableLiveFrame) || !previewUrl) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [cover, previewUrl, enableLiveFrame]);

  const livePreview = previewUrl && (!cover || enableLiveFrame) && visible ? (
    <iframe
      key={previewUrl}
      src={previewUrl}
      title={`${title} live website preview`}
      className={cn('pointer-events-none absolute left-0 top-0 border-0 bg-white transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0')}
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
      ref={stageRef}
      className={cn('relative aspect-[16/10] overflow-hidden bg-[#edf0f5]', className)}
      aria-label={previewUrl ? `Live preview of ${title}` : `Preview image of ${title}`}
    >
      {cover ? (
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={cover}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      ) : (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ background: `radial-gradient(circle at 78% 22%, ${palette[2]}55, transparent 30%), linear-gradient(135deg, ${palette[0]}, ${palette[1]} 115%)` }}
        >
          <div className="absolute -bottom-16 -right-8 h-56 w-56 rounded-full border border-white/15 bg-white/[0.05]" />
          <div className="absolute -bottom-8 right-24 h-32 w-32 rounded-full border border-white/10" />
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
            <p className="max-w-sm text-2xl font-semibold leading-tight text-white">{title}</p>
          </div>
        </div>
      )}

      {livePreview}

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
            Open project to explore
          </span>
        )}
      </div>

      {previewUrl && (!cover || enableLiveFrame) && visible && !loaded && (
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
