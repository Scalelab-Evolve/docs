import { RootProvider } from 'fumadocs-ui/provider/next';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { StaticSearch } from '@/components/static-search';
import { appName, basePath } from '@/lib/shared';
import '../global.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: { default: appName, template: '%s · ' + appName },
  icons: { icon: basePath + '/mark.svg' },
};

// Fumadocs scopes translation keys by component and accessibility context.
const chinese = {
  'Image Viewer(image zoom)(aria-label)': '图片查看器',
  'Images(image zoom)(aria-label)': '图片',
  'carousel(image zoom)(aria-roledescription)': '轮播图',
  'slide(image zoom)(aria-roledescription)': '幻灯片',
  'Zoom In(image zoom)(aria-label)': '放大',
  'Zoom Out(image zoom)(aria-label)': '缩小',
  'Close(image zoom)(aria-label)': '关闭',
  'Search(search trigger)': '搜索文档',
  'Open Search(search trigger)(aria-label)': '打开搜索',
  'Search(search dialog)': '搜索文档',
  'Close Search(search dialog)(aria-label)': '关闭搜索',
  'No results found(search dialog)': '没有匹配的结果',
  'On this page(table of contents)': '本页目录',
  'No Headings(table of contents)': '暂无小节',
  'Table of Contents(inline table of contents)': '本页目录',
  'Previous Page(page footer)': '上一页',
  'Next Page(page footer)': '下一页',
  'Previous Page(pagination)': '上一页',
  'Next Page(pagination)': '下一页',
  'Choose a language(language switcher)': '选择语言',
  'Language(language switcher)': '语言',
  'Light(theme switcher)(aria-label)': '浅色',
  'Dark(theme switcher)(aria-label)': '深色',
  'System(theme switcher)(aria-label)': '跟随系统',
  'Toggle Theme(theme switcher)(aria-label)': '切换主题',
  'Open Sidebar(sidebar)(aria-label)': '打开侧栏',
  'Close Sidebar(sidebar)(aria-label)': '关闭侧栏',
  'Collapse Sidebar(sidebar)(aria-label)': '收起侧栏',
  'Skip to Content(skip link)': '跳到正文',
  'Copy Text(code block)(aria-label)': '复制文本',
  'Copied Text(code block)(aria-label)': '已复制',
  'Copy Anchor Link(heading anchor)(aria-label)': '复制章节链接',
  'Copied Anchor Link(heading anchor)(aria-label)': '已复制章节链接',
};
export default async function Layout({children, params}: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!['zh', 'en'].includes(lang)) notFound();
  return (
    <html lang={lang === 'zh' ? 'zh-CN' : 'en'} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider search={{ SearchDialog: StaticSearch }} theme={{defaultTheme: 'light'}} i18n={{
          locale: lang, defaultLanguage: 'zh',
          locales: [{locale: 'zh', name: '简体中文'}, {locale: 'en', name: 'English'}],
          translations: lang === 'zh' ? chinese : {},
        }}>{children}</RootProvider>
      </body>
    </html>
  );
}
