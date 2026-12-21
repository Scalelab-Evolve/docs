import { basePath } from '@/lib/shared';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';

export default async function Layout({children, params}: LayoutProps<'/[lang]/docs'>) {
  const { lang } = await params;
  return (
    <DocsLayout tree={source.getPageTree(lang)}
      nav={{ title: <span className="wordmark"><img width={26} height={26} src={basePath + '/mark.svg'} alt=""/>RoboEvolve <span>Docs</span></span>, url: '/'+lang+'/docs/roborsibench' }}
      githubUrl="https://github.com/Scalelab-Evolve">
      {children}
    </DocsLayout>
  );
}
