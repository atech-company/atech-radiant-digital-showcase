import { useEffect, useRef, useState } from 'react';
import { MonitorUp } from 'lucide-react';
import { getProjectWebsite, supportsLivePreview } from '@/lib/project-urls';
import { cn } from '@/lib/utils';

type LiveProjectThumbnailProps = {
  title: string;
  websiteUrl?: string;
  cover?: string;
  className?: string;
};

const PREVIEW_WIDTH = 1280;
const PREVIEW_HEIGHT = 800;
const LivePreview = ({ src, title, loaded, onLoad }: { src: string; title: string; loaded: boolean; onLoad: (url?: string) => void }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / PREVIEW_WIDTH, height / PREVIEW_HEIGHT));
    });
    const visibility = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= 0.35;
      setVisible(inView);
      if (!inView) onLoad();
    }, { threshold: 0.35 });

    resize.observe(viewport);
    visibility.observe(viewport);
    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, [onLoad]);

  return (
    <div ref={viewportRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {visible && scale > 0 && (
        <iframe
          src={src}
          title={`${title} live website preview`}
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin allow-forms"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => onLoad(src)}
          className={cn('absolute left-1/2 top-1/2 origin-center border-0 bg-white transition-opacity duration-300', loaded ? 'opacity-100' : 'opacity-0')}
          style={{
            width: PREVIEW_WIDTH,
            height: PREVIEW_HEIGHT,
            transform: `translate(-50%, -50%) scale(${scale})`,
          }}
        />
      )}
    </div>
  );
};

const LiveProjectThumbnail = ({ title, websiteUrl, cover, className }: LiveProjectThumbnailProps) => {
  const website = getProjectWebsite(websiteUrl);
  const previewUrl = website && supportsLivePreview(website) ? website.href : undefined;
  const [liveUrl, setLiveUrl] = useState<string>();
  const isLive = Boolean(previewUrl && liveUrl === previewUrl);
  const hostname = website?.hostname.replace(/^www\./, '');

  return (
    <div className={cn('min-w-0 overflow-hidden border-b border-white/10 bg-[#101927]', className)}>
      <div className="flex h-9 items-center gap-2.5 border-b border-white/10 bg-[#162131] px-3 text-[0.7rem] font-medium text-muted-foreground">
        <MonitorUp className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="min-w-0 grow truncate">{hostname || 'Project preview'}</span>
        {hostname && <span className={cn('shrink-0', isLive && 'text-accent')}>{isLive ? 'Live' : 'Preview'}</span>}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(ellipse_at_top_right,hsl(216_55%_23%),#101927_70%)]">
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <span className="max-w-[24ch] break-words text-lg font-semibold text-foreground sm:text-xl">{title}</span>
        </div>
        {cover && (
          <img
            key={cover}
            src={cover}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(event) => { event.currentTarget.hidden = true; }}
            className="absolute inset-0 size-full object-cover object-top"
          />
        )}
        {previewUrl && (
          <LivePreview
            key={previewUrl}
            src={previewUrl}
            title={title}
            loaded={isLive}
            onLoad={setLiveUrl}
          />
        )}
      </div>
    </div>
  );
};

export default LiveProjectThumbnail;
