// Writes README.md and README.fa.md from one list of projects, so both always say the same. node scripts/readme.mjs
import fs from 'node:fs';
const G = 'https://github.com/maddixmhn/', pic = (n) => (fs.existsSync(`assets/${n}.webp`) ? `<p align="center"><img src="assets/${n}.webp" alt="" width="92%"></p>\n\n` : '');
// name, picture, address, repository, English, Persian, technology, workflow
const P = {
  arx: [
    ['ARX Arena', 'arx-arena', 'https://arx-arena.vercel.app', 'arx-arena', 'An open trading terminal. A ten-minute trade a day, a chess game against the market, the truth about top traders, the coming year in chances, and four agents that never stop.', 'ترمینال معاملهٔ متن‌باز: روزی یک معاملهٔ ده‌دقیقه‌ای، بازی شطرنج با بازار، حقیقت تریدرهای برتر، سال آینده با زبان احتمال، و چهار ایجنت بی‌وقفه.', 'JavaScript without packages · MCP · Vercel · GitHub Actions', 'P[Prices of 5 sources] --> E{Engine} --> T[Ten-minute trade] & G[Chess with the market] & S[The Seer]\n  E --> A1[Scout] & A2[Reader] & A3[Caller] --> J{{Judge}} --> D[Desk, Telegram, MCP]\n  G & S --> R[(Public record)] -->|marked later| E'],
    ['ARX AI', 'arx-ai', 'https://arx-family.vercel.app/ai', 'arx-ai', 'Your agents in one workspace, on the desktop and the web, with ARX screens and plugins.', 'همهٔ ایجنت‌ها در یک فضای کار، روی دسکتاپ و وب، با صفحه‌ها و پلاگین‌های ARX.', 'TypeScript · React · Electron', 'U[You] --> W[Workspace] --> M{Model router}\n  M --> L[Local model] & C[Cloud model]\n  W --> PL[Plugins] & SC[ARX screens] --> F[Files, web, terminal]'],
    ['ARX Man', 'arx-man', 'https://arx-man-app.vercel.app', 'arx-man', 'An assistant that lives on your own computer. It picks a model that fits the machine and asks before it changes anything.', 'دستیاری که روی کامپیوتر خودت زندگی می‌کند. مدلی انتخاب می‌کند که به دستگاه بخورد و پیش از هر تغییر می‌پرسد.', 'Python · local models · 9router', 'Q[Question] --> H{Fits this machine?}\n  H -->|yes| L[Local model]\n  H -->|no| S[Service of your choice]\n  L & S --> T[Tool] --> Y{Your yes} -->|yes| X[Done, written down]\n  Y -->|no| Q'],
    ['ARX OS', 'arx-os', 'https://arx-os-app.vercel.app', 'arx-os', 'A Debian desktop that starts from a USB stick, with ARX Man, ARX Code and an offline model.', 'دسکتاپ دبیان که از فلش بالا می‌آید، با ARX Man، ARX Code و یک مدل آفلاین.', 'Debian live-build · Shell · systemd', 'D[Debian] --> B[live-build] --> K[Packages, look, keys] --> I[(ISO)]\n  M[ARX Man, pinned] & C[ARX Code] & O[Offline model] --> K\n  I --> V[Test in a virtual machine] --> R[Release with checksum]'],
    ['ARX Code', '', '', 'arxcode', 'An open-source coding agent that works on your machine.', 'ایجنت کدنویسی متن‌باز که روی دستگاه خودت کار می‌کند.', 'Rust · TypeScript', 'I[Task] --> P[Plan] --> E[Edit] --> T[Test] -->|red| E\n  T -->|green| C[Commit]'],
    ['ARX Plugins', '', '', 'arx-plugins', 'Plugins for ARX AI and other coding agents.', 'پلاگین برای ARX AI و ایجنت‌های کدنویسی دیگر.', 'JavaScript · MCP', 'A[Agent] --> M[MCP] --> P1[Skills] & P2[Commands] & P3[Hooks]'],
    ['ARX family', '', 'https://arx-family.vercel.app', 'arx-site', 'The whole ARX family on one site.', 'همهٔ خانوادهٔ ARX در یک سایت.', 'JavaScript', 'S[Site] --> A[Assistant] & O[Desktop] & C[Coding agent] & N[Panel] & M[Model]'],
  ],
  net: [
    ['ARX VPN', '', G + 'arx-vpn/releases/latest', 'arx-vpn', 'One app instead of five: proxies, WireGuard, AmneziaWG, OpenVPN, SSH and DNS tunnels, for Android, Windows, macOS and Linux.', 'یک برنامه به‌جای پنج برنامه: پروکسی، WireGuard، AmneziaWG، OpenVPN، SSH و تونل DNS، برای اندروید، ویندوز، مک و لینوکس.', 'Kotlin Multiplatform · Go cores', 'L[Link or subscription] --> P{Protocol}\n  P --> X[Xray] & S[sing-box] & W[WireGuard, Amnezia] & O[OpenVPN] & H[SSH, DNS]\n  X & S & W & O & H --> T[Speed test] --> B[Best route]'],
    ['Maddix Tools', 'tools', 'https://maddixtools.vercel.app', 'Maddix-tools', 'A toolbox in Persian and English for network checks, security labs and everyday developer work.', 'جعبه‌ابزار فارسی و انگلیسی برای بررسی شبکه، آزمایشگاه امنیت و کار روزمرهٔ برنامه‌نویسی.', 'JavaScript · Node.js', 'H[Host or address] --> N[DNS, WHOIS, TLS, ports] & G[Place and network] & S[Security lab]\n  N & G & S --> R[Report]'],
    ['DarkWhisper', 'darkwhisper', 'https://whisker-site.vercel.app', 'DarkWhisper', 'A support desk and CRM for your own server. Customers see the chat, strangers a 404, the team comes in through WireGuard. Built on Chatwoot.', 'میز پشتیبانی و CRM برای سرور خودت. مشتری چت را می‌بیند، غریبه ۴۰۴، و تیم از WireGuard وارد می‌شود. بر پایهٔ Chatwoot.', 'Ruby · Vue · WireGuard', 'C[Customer] --> W[Chat] --> D[(Desk)]\n  X[Stranger] --> N[404]\n  T[Team] --> G[WireGuard] --> D'],
    ['MaddixSuite', '', '', 'MaddixSuite', 'Diagnose, repair, back up and secure Windows and Linux.', 'عیب‌یابی، تعمیر، پشتیبان و امن‌سازی ویندوز و لینوکس.', 'PowerShell · Bash', 'S[System] --> D[Diagnose] --> R[Repair] --> B[Back up] --> H[Harden] --> D'],
    ['Project Aurora', '', '', 'Project-Aurora', 'A web platform on Azure, built with Terraform and Ansible.', 'سکوی وب روی Azure، ساخته‌شده با Terraform و Ansible.', 'Terraform · Ansible · Azure', 'C[Commit] --> P[terraform plan] --> Y{Review} --> A[apply] --> V[Virtual network, machines, balancer] --> N[Ansible] --> M[Monitoring]'],
  ],
  web: [
    ['Faran', 'faran', 'https://faranlms.vercel.app', 'faranlms', 'A digital university run by agents, built for a seminar.', 'دانشگاه دیجیتالی که ایجنت‌ها می‌گردانند، ساخته‌شده برای یک سمینار.', 'JavaScript · agents', 'S[Student] --> F[Front desk] --> R{Router}\n  R --> E[Education] & L[Library] & M[Money] & H[Health]\n  E & L & M & H --> Q[Quality check] --> S'],
    ['Evaluator', '', 'https://x-ray-eval.vercel.app', 'x-ray', 'Measures the agents of a university from outside.', 'ایجنت‌های یک دانشگاه را از بیرون می‌سنجد.', 'JavaScript · Android', 'A[Agents] --> P[Probe] --> J{Score} --> B[Live room]\n  O[Professor] --> J'],
    ['maddix.ir', '', 'https://maddix.ir', '', 'My own site: a city of projects with an assistant.', 'سایت خودم: شهری از پروژه‌ها با یک دستیار.', 'JavaScript · Three.js · Workers', 'V[Visitor] --> C[City of projects] --> A[Assistant] --> K[(Knowledge)]\n  C --> L[Live status]'],
    ['Balerion', 'balerion', 'https://dashyar.vercel.app', 'balerion', 'A bilingual website with a React front and a Django API.', 'وب‌سایت دوزبانه با React و Django.', 'React · Django · JWT', 'R[React] --> J[JWT] --> D[Django API] --> P[(Database)]'],
    ['Dreamfyre', 'dreamfyre', 'https://vermitor.vercel.app', 'dreamfyre', 'An animated one-page portfolio template.', 'قالب نمونه‌کار تک‌صفحه‌ای متحرک.', 'React · TypeScript', 'C[Content] --> S[Scenes] --> P[One page]'],
    ['Soudaye Parvaz', 'soudaye', 'https://soudaye-parvaz.vercel.app', 'soudaye-parvaz', 'A travel site in Persian.', 'سایت سفر به فارسی.', 'React · TypeScript', 'T[Tours] --> S[Search] --> B[Request]'],
  ],
};
const L = {
  en: { dir: '', other: '<p align="right"><a href="README.fa.md">فارسی</a></p>', intro: 'I build delivery pipelines, Kubernetes platforms and Linux servers, and open tools that put AI agents to work.', how: 'How it all runs', howText: 'Every push, issue, schedule and visit starts something. This drawing moves.', detail: ['The pipeline in detail', 'The agents in detail', 'Who watches whom'], proj: 'Projects', closed: 'Click a name to open it.', heads: { arx: 'ARX: tools that live behind your own walls', net: 'Networks, security and cloud', web: 'Web' }, open: 'Open', code: 'Code', numbers: 'Numbers', numText: 'Drawn every day from the data of GitHub.', act: 'Activity', stack: 'What I work with', bio: 'About', links: 'Links', wf: 'Workflow files of this page', foot: 'This page redraws itself every day.' },
  fa: { dir: ' dir="rtl"', other: '<p align="left"><a href="README.md">English</a></p>', intro: 'خط تحویل نرم‌افزار، سکوی Kubernetes و سرور لینوکس می‌سازم، و ابزارهای متن‌بازی که ایجنت‌های هوش مصنوعی را به کار می‌گیرند.', how: 'همه‌چیز چطور کار می‌کند', howText: 'هر push، issue، زمان‌بندی و بازدید چیزی را راه می‌اندازد. این تصویر حرکت می‌کند.', detail: ['جزئیات خط تولید', 'جزئیات ایجنت‌ها', 'چه کسی مراقب چه کسی است'], proj: 'پروژه‌ها', closed: 'برای باز شدن، روی نام بزن.', heads: { arx: 'ARX: ابزارهایی پشت دیوارهای خودت', net: 'شبکه، امنیت و ابر', web: 'وب' }, open: 'باز کردن', code: 'کد', numbers: 'اعداد', numText: 'هر روز از دادهٔ خود GitHub کشیده می‌شود.', act: 'فعالیت', stack: 'با چه کار می‌کنم', bio: 'درباره', links: 'لینک‌ها', wf: 'فایل‌های workflow این صفحه', foot: 'این صفحه هر روز خودش را از نو می‌کشد.' },
};
const mer = (s, d = 'LR') => `\`\`\`mermaid\n%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%\nflowchart ${d}\n  ${s}\n\`\`\``;
const drop = (title, body, sub = '') => `<details>\n<summary><b>${title}</b>${sub ? `&nbsp; ${sub}` : ''}</summary>\n<br>\n\n${body}\n\n</details>`;
const PIPE = `subgraph IN[Triggers]
    A1[git push] & A2[schedule] & A3[issue or PR] & A4[webhook]
  end
  subgraph ORC[Orchestrator]
    B1[Read the last changes] --> B2{What changed?}
  end
  IN --> B1
  subgraph CHECK[Proof]
    C1[Lint and types] --> C2[Unit tests] --> C3[Clicks in a real browser] --> C4[Secrets and CVE scan]
  end
  B2 -->|code| C1
  B2 -->|pictures| P1[3D graphs] --> P2[Themes, one a day]
  B2 -->|numbers| N1[Growth, benchmark, visits]
  subgraph BUILD[Build]
    D1[Android] & D2[Windows] & D3[macOS] & D4[Linux] & D5[ISO] --> D6[Sign and checksum]
  end
  C4 --> D1 & D2 & D3 & D4 & D5
  C4 -->|web| E1[Vercel] & E2[Cloudflare]
  D6 --> E3[GitHub Releases]
  subgraph WATCH[Watch]
    F1[Health of every site] --> F2{Down?}
    F2 -->|yes| F3[Issue and Telegram]
    F2 -->|no| F4[(History)]
  end
  E1 & E2 & E3 --> F1
  F3 --> B1
  P2 & N1 & F4 --> R[This page]`;
const AGENT = `W((Wake up)) --> S1[Scout: every market] & S2[Reader: news, calendar] & S3[Caller: next hour]
  S3 -->|an hour later| M{Was I right?} -->|mark| S3
  S1 & S2 & S3 --> J{{Judge}}
  J -->|big news near| O[Stay out]
  J -->|proven signal| L[Look, small risk]
  J -->|nothing| N[No trade]
  O & L & N --> K[(Public record)]
  U[Your own agent: a goal, a budget] --> T{Budget left?}
  T -->|yes| R[Model router] --> R1[Local] & R2[9router] & R3[Cloud]
  T -->|no| Z[Sleep until tomorrow]
  R1 & R2 & R3 -->|only reads| J`;
const EYES = `V[Visitor] --> G[GitHub] & W[maddix.ir]
  G -->|14 days only| C[Maddix Control]
  W --> C
  C --> H[(History, encrypted)] --> P[Visits on this page] & D[My dashboard]
  C --> S[34 sites] -->|down| T[Telegram]
  C --> B[Bot updates] -->|tested| M[Merge]`;
const YAML = `maddix:
  name: "maddix"
  role: "DevOps engineer, cloud architect"
  location: "Iran"
  focus:
    - pipelines that prove before they ship
    - Kubernetes and Linux in production
    - infrastructure as code
    - agents that work without being asked
  learning: [Go, cloud security]
  belief: "Reliable systems through clean architecture and automation"`;
const ART = String.raw`
███╗   ███╗ █████╗ ██████╗ ██████╗ ██╗██╗  ██╗
████╗ ████║██╔══██╗██╔══██╗██╔══██╗██║╚██╗██╔╝
██╔████╔██║███████║██║  ██║██║  ██║██║ ╚███╔╝
██║╚██╔╝██║██╔══██║██║  ██║██║  ██║██║ ██╔██╗
██║ ╚═╝ ██║██║  ██║██████╔╝██████╔╝██║██╔╝ ██╗
╚═╝     ╚═╝╚═╝  ╚═╝╚═════╝ ╚═════╝ ╚═╝╚═╝  ╚═╝
 CI/CD · Kubernetes · Linux · Agents · Security`.slice(1);
const badge = (t, c, href, logo) => `<a href="${href}"><img src="https://img.shields.io/badge/${encodeURIComponent(t).replace(/-/g, '--')}-${c}?style=for-the-badge${logo ? `&logo=${logo}&logoColor=white` : ''}" alt="${t}"></a>`, img = (n, alt) => `<p align="center"><img src="assets/gen/${n}.svg" alt="${alt}" width="100%"></p>`;
const THEMES = ['night-view', 'night-green', 'gitblock'], ROT = `profile-${THEMES[Math.floor(Date.now() / 864e5) % THEMES.length]}.svg`;
const files = [['profile-stats.yml', 'terminal, workflow, growth, benchmark, visits'], ['profile-3d.yml', '3D graphs']];
for (const [lang, t] of Object.entries(L)) {
  const i = lang === 'fa' ? 5 : 4, proj = Object.entries(P).map(([k, l]) => `### ${t.heads[k]}\n\n${l.map((p) => drop(p[0], `${pic(p[1])}${p[i]}\n\n${mer(p[7])}\n\n\`${p[6].split(' · ').join('` `')}\`\n\n${[p[2] && `[${t.open}](${p[2]})`, p[3] && `[${t.code}](${G}${p[3]})`].filter(Boolean).join(' · ')}`)).join('\n\n')}`).join('\n\n');
  const wrap = (s) => (t.dir ? `<div${t.dir}>\n\n${s}\n\n</div>` : s);
  fs.writeFileSync(lang === 'fa' ? 'README.fa.md' : 'README.md', `${t.other}

${img('terminal', 'Terminal: who maddix is, live')}

${wrap(t.intro)}

<p align="center">
  <a href="https://hits.sh/github.com/maddixmhn/"><img src="https://hits.sh/github.com/maddixmhn.svg?view=today-total&style=for-the-badge&label=visits%20today%20%2F%20all&color=1fb584&labelColor=0a0a0a" alt="Visits today and in all"></a>
  <img src="https://img.shields.io/github/followers/maddixmhn?style=for-the-badge&color=0a0a0a&labelColor=0a0a0a&logo=github" alt="Followers">
  <img src="https://img.shields.io/github/stars/maddixmhn?style=for-the-badge&color=0a0a0a&labelColor=0a0a0a&logo=github" alt="Stars">
  <a href="https://skyline3d.in/maddixmhn"><img src="https://img.shields.io/badge/3D%20skyline-0a0a0a?style=for-the-badge&logo=github&logoColor=white" alt="3D skyline"></a>
</p>

## ${t.how}

${wrap(t.howText)}

${img('workflow', 'Animated workflow: triggers, orchestrator, build, agents, ship, watch')}

${drop(t.detail[0], mer(PIPE, 'TB'))}

${drop(t.detail[1], mer(AGENT, 'LR'))}

${drop(t.detail[2], mer(EYES, 'LR'))}

## ${t.proj}

${wrap(t.closed)}

${proj}

## ${t.numbers}

${wrap(t.numText)}

${img('growth', 'Growth: contributions each month since the first year')}

${img('benchmark', 'Benchmark: the last 90 days against the 90 before')}

${img('visits', 'Visits of my repositories')}

## ${t.act}

<p align="center"><img src="profile-3d-contrib/profile-night-rainbow.svg" alt="3D contribution graph" width="95%"></p>
<p align="center"><img src="https://github-readme-activity-graph.vercel.app/graph?username=maddixmhn&bg_color=0a0a0a&color=fafafa&line=1fb584&point=fafafa&area=true&hide_border=true" alt="Activity of the last month" width="95%"></p>
<p align="center">
  <img src="https://github-readme-stats-anuraghazra1.vercel.app/api?username=maddixmhn&show_icons=true&hide_border=true&hide_rank=true&bg_color=0a0a0a&title_color=fafafa&text_color=cfcfcf&icon_color=1fb584" alt="GitHub statistics" height="165">
  <img src="https://github-readme-stats-anuraghazra1.vercel.app/api/top-langs/?username=maddixmhn&layout=compact&hide_border=true&bg_color=0a0a0a&title_color=fafafa&text_color=cfcfcf" alt="Most used languages" height="165">
</p>
<p align="center"><img src="https://streak-stats.demolab.com/?user=maddixmhn&background=0a0a0a&hide_border=true&stroke=2a2a2a&ring=1fb584&fire=1fb584&currStreakLabel=1fb584&currStreakNum=fafafa&sideNums=fafafa&sideLabels=cfcfcf&dates=8f8f8f" alt="Streak"></p>
<p align="center"><img src="profile-3d-contrib/${ROT}" alt="3D contribution graph, a new theme every day" width="95%"></p>

## ${t.stack}

<p align="center"><img src="https://skillicons.dev/icons?i=linux,docker,kubernetes,terraform,ansible,azure,aws,githubactions,gitlab,nginx,prometheus,grafana,postgres,redis,mongodb,python,go,ts,js,nodejs,bash,git&perline=11&theme=dark" alt="Linux, Docker, Kubernetes, Terraform, Ansible, Azure, AWS and more"></p>

${drop(t.bio, `\`\`\`text\n${ART}\n\`\`\`\n\n\`\`\`yaml\n${YAML}\n\`\`\``)}

${drop(t.links, `<p align="center">\n  ${[badge('maddix.ir', '0a0a0a', 'https://maddix.ir', 'vercel'), badge('GitLab', 'FC6D26', 'https://gitlab.com/maddixmhn', 'gitlab')].join('\n  ')}\n</p>`)}

${drop(t.wf, files.map(([f, a]) => `- [\`${f}\`](.github/workflows/${f}): ${a}`).join('\n'))}

<p align="center"><sub>${t.foot}</sub></p>
`);
}
