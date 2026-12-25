import Link from 'next/link';
import { ArrowUpRight, Waypoints, Terminal, Boxes, Network, Download, ListChecks, Play, BookOpen, ClipboardCheck, ChartColumn } from 'lucide-react';

export function Overview({ lang, simulator = false }: { lang: string; simulator?: boolean }) {
  const zh = lang === 'zh';
  const stages = simulator ? [ListChecks, Boxes, Play, ClipboardCheck] : [Play, BookOpen, ClipboardCheck, ChartColumn];
  const items = simulator ? [
    { url: 'roboevolve/install', title: zh?'安装 RoboEvolve':'Install RoboEvolve', icon: Download,
      desc: zh?'配置仿真环境与任务依赖':'Set up the simulation environment' },
    { url: 'roboevolve/assets', title: zh?'下载场景资产':'Download assets', icon: Boxes,
      desc: zh?'获取机器人、物体与背景':'Get robots, objects and backgrounds' },
    { url: 'roboevolve/first-task', title: zh?'运行第一个任务':'Run your first task', icon: Terminal,
      desc: zh?'拨动开关并读取专家轨迹':'Flip a switch and read the trajectory' },
    { url: 'roboevolve/evaluation', title: zh?'评测策略':'Evaluate a policy', icon: Waypoints,
      desc: zh?'接入策略并查看评测结果':'Connect a policy and inspect results' },
  ] : [
    { url: 'roborsibench/quickstart', title: zh?'运行首个策略':'Run a policy', icon: Terminal,
      desc: zh?'通过超市 A1 验证策略接入':'Verify integration on A1' },
    { url: 'roborsibench/protocols', title: zh?'选择评测协议':'Choose a protocol', icon: Waypoints,
      desc: 'Zero-shot · Direct · Transfer' },
    { url: 'roborsibench/client', title: 'API Reference', icon: Network,
      desc: zh?'查找方法、参数、返回值和示例':'Find methods, parameters, returns and examples' },
    { url: 'roborsibench/policy', title: zh?'接入 Policy':'Connect a policy', icon: Boxes,
      desc: zh?'实现决策循环和阶段回调':'Implement the decision loop' },
  ];
  return <div className="not-prose overview">
    <div className="bench-flow">
      {(simulator ? [
        [zh?'选择任务':'Task',zh?'任务 ID':'Task ID'],
        [zh?'加载场景':'Scene',zh?'本体与物体':'Robot and objects'],
        [zh?'执行动作':'Control',zh?'专家或策略':'Expert or policy'],
        [zh?'检查结果':'Result',zh?'成功判据':'Success criteria'],
      ] : [
        [zh?'初始化':'Initialize',zh?'策略快照':'Snapshot'],
        [zh?'练习':'Playground',zh?'经验迭代':'Iterate'],
        [zh?'盲考':'Exam',zh?'独立种子':'Isolated seeds'],
        [zh?'评分':'Score',zh?'声明与判定':'Declaration + Check'],
      ]).map(([title,sub], index) => {
        const Icon = stages[index];
        return <div key={title}>
          <span aria-hidden="true"><Icon size={17}/></span>
          <strong>{title}</strong><small>{sub}</small>
        </div>;
      })}
    </div>
    <div className="start-links">{items.map(({url,title,desc,icon:Icon})=>
      <Link href={'/'+lang+'/docs/'+url} key={url}>
        <div><Icon size={18}/><ArrowUpRight size={16}/></div>
        <strong>{title}</strong><small>{desc}</small>
      </Link>)}</div>
  </div>;
}
