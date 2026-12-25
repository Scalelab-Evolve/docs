import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import { ExternalLink, ZoomIn } from 'lucide-react';
import { basePath } from '@/lib/shared';

export function Architecture({ lang, alt }: { lang: 'zh' | 'en'; alt: string }) {
  const zh = lang === 'zh';
  const image = {
    src: `${basePath}/roboevolve/architecture-${lang}.png`,
    width: 2880, height: 1620, alt, unoptimized: true,
  };

  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-fd-border">
      <ImageZoom {...image} zoomInProps={image} className="h-auto w-full" />
      <figcaption className="flex items-center justify-between gap-2 bg-fd-secondary px-4 py-2.5 text-sm">
        <span className="flex items-center gap-2 text-fd-muted-foreground">
          <ZoomIn size={16} aria-hidden />
          {zh ? '点击图片放大' : 'Click to zoom'}
        </span>
        <a href={image.src} target="_blank" rel="noopener" className="flex items-center gap-1 text-fd-primary hover:underline">
          {zh ? '查看原图' : 'Open full image'}
          <ExternalLink size={14} aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}
