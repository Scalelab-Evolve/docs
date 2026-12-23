'use client';

import { useId, useEffect, useRef, useState } from 'react';
import { basePath } from '@/lib/shared';
import { Expand, X } from 'lucide-react';

type DiagramEngine = {
  initialize: (opts: Record<string, unknown>) => void;
  render: (id: string, chart: string) => Promise<{ svg: string }>;
};
declare global { interface Window { mermaid?: DiagramEngine } }

let enginePromise: Promise<DiagramEngine> | undefined;

function loadEngine() {
  // All diagrams share the same script and initialization.
  return enginePromise ??= new Promise<DiagramEngine>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = basePath + '/mermaid.min.js';
    script.onload = () => window.mermaid ? resolve(window.mermaid) : reject();
    script.onerror = reject;
    document.head.appendChild(script);
  }).then(engine => {
      engine.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base',
        fontFamily: 'system-ui, sans-serif', themeVariables: {
          primaryColor: '#eaf2ff', primaryBorderColor: '#7c9ee5', primaryTextColor: '#163565',
          lineColor: '#536d94', secondaryColor: '#e6f8f4', tertiaryColor: '#f2f6fc',
          clusterBorder: '#b4c7e6', clusterBkg: '#f7faff', noteBkgColor: '#eff6ff',
          actorBkg: '#edf4ff', actorBorder: '#81a1dc', actorTextColor: '#1c365e',
          labelBoxBkgColor: '#e5edfc', signalColor: '#375182', signalTextColor: '#22385c',
        }, flowchart: { rankSpacing: 32, nodeSpacing: 36, padding: 10, wrappingWidth: 184, minNodeWidth: 96 },
        sequence: { wrap: true, useMaxWidth: true, width: 185, actorMargin: 40 },
      });
    return engine;
  });
}

export function Diagram({ chart, title, lang }: { chart: string; title: string; lang: string }) {
  const id = 'diagram' + useId().replace(/\W/g, '');
  const ref = useRef<HTMLDialogElement>(null);
  const [svg, setSvg] = useState('');
  const [failed, setFailed] = useState(false);
  const zh = lang === 'zh';

  useEffect(() => {
    let active = true;
    loadEngine().then(engine => engine.render(id, chart))
      .then(({ svg }) => { if (active) setSvg(svg); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false };
  }, [chart, id]);

  return <figure className="diagram not-prose">
    <figcaption>{title}
      {svg && <button onClick={() => ref.current?.showModal()}><Expand size={15}/>{zh?'放大':'Expand'}</button>}
    </figcaption>
    {failed ? <pre>{chart}</pre> : svg ?
      <div className="drawing" role="img" aria-label={title} dangerouslySetInnerHTML={{__html:svg}}/> :
      <div className="draw-loading">{zh ? '正在加载图表…' : 'Loading diagram…'}</div>}
    <dialog ref={ref} className="zoom">
      <form method="dialog"><button aria-label={zh?'关闭':'Close'}><X size={20}/></button></form>
      <div className="drawing" dangerouslySetInnerHTML={{__html:svg.replaceAll(id,id+'zoom')}}/>
    </dialog>
  </figure>
}
