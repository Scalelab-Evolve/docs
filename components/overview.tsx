import Link from 'next/link';
import { ArrowUpRight, Waypoints, Terminal, Boxes, Network, Download, ListChecks } from 'lucide-react';

export function Overview({ lang, simulator = false }: { lang: string; simulator?: boolean }) {
  const zh = lang === 'zh';
  const items = simulator ? [
    { url: 'roboevolve/install', title: zh?'安装 RoboEvolve':'Install RoboEvolve', icon: Download,
      desc: zh?'配置仿真环境、插件与场景资产':'Set up simulation and assets' },
    { url: 'roboevolve/first-scene', title: zh?'运行首个场景':'Run a first scene', icon: Terminal,
      desc: zh?'加载超市 A1 并读取评分报告':'Run supermarket A1 and read its report' },
    { url: 'roborsibench/tasks', title: zh?'浏览任务表':'Browse tasks', icon: ListChecks,
      desc: zh?'查询三个场景的 30 个任务 ID':'Find the 30 task IDs across three scenes' },
    { url: 'roborsibench', title: zh?'评测机器人策略':'Evaluate a policy', icon: Waypoints,
      desc: zh?'了解 RoboRSIBench 的评测流程':'Explore RoboRSIBench protocols' },
  ] : [
    { url: 'roborsibench/quickstart', title: zh?'运行首个策略':'Run a policy', icon: Terminal,
      desc: zh?'通过超市 A1 验证策略接入':'Verify integration on A1' },
    { url: 'roborsibench/protocols', title: zh?'选择评测协议':'Choose a protocol', icon: Waypoints,
      desc: 'Zero-shot · Direct · Transfer' },
    { url: 'roborsibench/architecture', title: zh?'架构与生命周期':'Architecture', icon: Network,
      desc: zh?'追踪评测从调度到交卷的过程':'Trace the client lifecycle' },
    { url: 'roborsibench/policy', title: zh?'接入 Policy':'Connect a policy', icon: Boxes,
      desc: zh?'实现决策循环和阶段回调':'Implement the decision loop' },
  ];
  return <div className="not-prose overview">
    <div className="bench-flow">
      {(simulator ? [
        ['01',zh?'选择任务':'Task',zh?'任务 ID':'Task ID'],
        ['02',zh?'初始化':'Setup',zh?'场景与种子':'Scene and seed'],
        ['03',zh?'仿真交互':'Simulation',zh?'观测与动作':'Observe and act'],
        ['04',zh?'任务判定':'Check',zh?'完成与进度':'Success and progress'],
      ] : [
        ['01',zh?'初始化':'Initialize',zh?'策略快照':'Snapshot'],
        ['02',zh?'练习':'Playground',zh?'经验迭代':'Iterate'],
        ['03',zh?'盲考':'Exam',zh?'独立种子':'Isolated seeds'],
        ['04',zh?'评分':'Score',zh?'声明与判定':'Declaration + Check'],
      ]).map(([index,title,sub])=><div key={index}>
        <span>{index}</span><strong>{title}</strong><small>{sub}</small>
      </div>)}
    </div>
    <div className="start-links">{items.map(({url,title,desc,icon:Icon})=>
      <Link href={'/'+lang+'/docs/'+url} key={url}>
        <div><Icon size={18}/><ArrowUpRight size={16}/></div>
        <strong>{title}</strong><small>{desc}</small>
      </Link>)}</div>
  </div>;
}
