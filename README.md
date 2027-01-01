<p align="right"><a href="README.fa.md">فارسی</a></p>

<p align="center"><img src="assets/gen/terminal.svg" alt="Terminal: who maddix is, live" width="100%"></p>

I build delivery pipelines, Kubernetes platforms and Linux servers, and open tools that put AI agents to work.

<p align="center">
  <a href="https://hits.sh/github.com/maddixmhn/"><img src="https://hits.sh/github.com/maddixmhn.svg?view=today-total&style=for-the-badge&label=visits%20today%20%2F%20all&color=1fb584&labelColor=0a0a0a" alt="Visits today and in all"></a>
  <img src="https://img.shields.io/github/followers/maddixmhn?style=for-the-badge&color=0a0a0a&labelColor=0a0a0a&logo=github" alt="Followers">
  <img src="https://img.shields.io/github/stars/maddixmhn?style=for-the-badge&color=0a0a0a&labelColor=0a0a0a&logo=github" alt="Stars">
  <a href="https://skyline3d.in/maddixmhn"><img src="https://img.shields.io/badge/3D%20skyline-0a0a0a?style=for-the-badge&logo=github&logoColor=white" alt="3D skyline"></a>
</p>

## How it all runs

Every push, issue, schedule and visit starts something. This drawing moves.

<p align="center"><img src="assets/gen/workflow.svg" alt="Animated workflow: triggers, orchestrator, build, agents, ship, watch" width="100%"></p>

<details>
<summary><b>The pipeline in detail</b></summary>
<br>

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart TB
  subgraph IN[Triggers]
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
  P2 & N1 & F4 --> R[This page]
```

</details>

<details>
<summary><b>The agents in detail</b></summary>
<br>

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  W((Wake up)) --> S1[Scout: every market] & S2[Reader: news, calendar] & S3[Caller: next hour]
  S3 -->|an hour later| M{Was I right?} -->|mark| S3
  S1 & S2 & S3 --> J{{Judge}}
  J -->|big news near| O[Stay out]
  J -->|proven signal| L[Look, small risk]
  J -->|nothing| N[No trade]
  O & L & N --> K[(Public record)]
  U[Your own agent: a goal, a budget] --> T{Budget left?}
  T -->|yes| R[Model router] --> R1[Local] & R2[9router] & R3[Cloud]
  T -->|no| Z[Sleep until tomorrow]
  R1 & R2 & R3 -->|only reads| J
```

</details>

<details>
<summary><b>Who watches whom</b></summary>
<br>

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  V[Visitor] --> G[GitHub] & W[maddix.ir]
  G -->|14 days only| C[Maddix Control]
  W --> C
  C --> H[(History, encrypted)] --> P[Visits on this page] & D[My dashboard]
  C --> S[34 sites] -->|down| T[Telegram]
  C --> B[Bot updates] -->|tested| M[Merge]
```

</details>

## Projects

Click a name to open it.

### ARX: tools that live behind your own walls

<details>
<summary><b>ARX Arena</b></summary>
<br>

<p align="center"><img src="assets/arx-arena.webp" alt="" width="92%"></p>

An open trading terminal. A ten-minute trade a day, a chess game against the market, the truth about top traders, the coming year in chances, and four agents that never stop.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  P[Prices of 5 sources] --> E{Engine} --> T[Ten-minute trade] & G[Chess with the market] & S[The Seer]
  E --> A1[Scout] & A2[Reader] & A3[Caller] --> J{{Judge}} --> D[Desk, Telegram, MCP]
  G & S --> R[(Public record)] -->|marked later| E
```

`JavaScript without packages` `MCP` `Vercel` `GitHub Actions`

[Open](https://arx-arena.vercel.app) · [Code](https://github.com/maddixmhn/arx-arena)

</details>

<details>
<summary><b>ARX AI</b></summary>
<br>

<p align="center"><img src="assets/arx-ai.webp" alt="" width="92%"></p>

Your agents in one workspace, on the desktop and the web, with ARX screens and plugins.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  U[You] --> W[Workspace] --> M{Model router}
  M --> L[Local model] & C[Cloud model]
  W --> PL[Plugins] & SC[ARX screens] --> F[Files, web, terminal]
```

`TypeScript` `React` `Electron`

[Open](https://arx-family.vercel.app/ai) · [Code](https://github.com/maddixmhn/arx-ai)

</details>

<details>
<summary><b>ARX Man</b></summary>
<br>

<p align="center"><img src="assets/arx-man.webp" alt="" width="92%"></p>

An assistant that lives on your own computer. It picks a model that fits the machine and asks before it changes anything.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  Q[Question] --> H{Fits this machine?}
  H -->|yes| L[Local model]
  H -->|no| S[Service of your choice]
  L & S --> T[Tool] --> Y{Your yes} -->|yes| X[Done, written down]
  Y -->|no| Q
```

`Python` `local models` `9router`

[Open](https://arx-man-app.vercel.app) · [Code](https://github.com/maddixmhn/arx-man)

</details>

<details>
<summary><b>ARX OS</b></summary>
<br>

<p align="center"><img src="assets/arx-os.webp" alt="" width="92%"></p>

A Debian desktop that starts from a USB stick, with ARX Man, ARX Code and an offline model.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  D[Debian] --> B[live-build] --> K[Packages, look, keys] --> I[(ISO)]
  M[ARX Man, pinned] & C[ARX Code] & O[Offline model] --> K
  I --> V[Test in a virtual machine] --> R[Release with checksum]
```

`Debian live-build` `Shell` `systemd`

[Open](https://arx-os-app.vercel.app) · [Code](https://github.com/maddixmhn/arx-os)

</details>

<details>
<summary><b>ARX Code</b></summary>
<br>

An open-source coding agent that works on your machine.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  I[Task] --> P[Plan] --> E[Edit] --> T[Test] -->|red| E
  T -->|green| C[Commit]
```

`Rust` `TypeScript`

[Code](https://github.com/maddixmhn/arxcode)

</details>

<details>
<summary><b>ARX Plugins</b></summary>
<br>

Plugins for ARX AI and other coding agents.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  A[Agent] --> M[MCP] --> P1[Skills] & P2[Commands] & P3[Hooks]
```

`JavaScript` `MCP`

[Code](https://github.com/maddixmhn/arx-plugins)

</details>

<details>
<summary><b>ARX family</b></summary>
<br>

The whole ARX family on one site.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  S[Site] --> A[Assistant] & O[Desktop] & C[Coding agent] & N[Panel] & M[Model]
```

`JavaScript`

[Open](https://arx-family.vercel.app) · [Code](https://github.com/maddixmhn/arx-site)

</details>

### Networks, security and cloud

<details>
<summary><b>ARX VPN</b></summary>
<br>

One app instead of five: proxies, WireGuard, AmneziaWG, OpenVPN, SSH and DNS tunnels, for Android, Windows, macOS and Linux.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  L[Link or subscription] --> P{Protocol}
  P --> X[Xray] & S[sing-box] & W[WireGuard, Amnezia] & O[OpenVPN] & H[SSH, DNS]
  X & S & W & O & H --> T[Speed test] --> B[Best route]
```

`Kotlin Multiplatform` `Go cores`

[Open](https://github.com/maddixmhn/arx-vpn/releases/latest) · [Code](https://github.com/maddixmhn/arx-vpn)

</details>

<details>
<summary><b>Maddix Tools</b></summary>
<br>

<p align="center"><img src="assets/tools.webp" alt="" width="92%"></p>

A toolbox in Persian and English for network checks, security labs and everyday developer work.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  H[Host or address] --> N[DNS, WHOIS, TLS, ports] & G[Place and network] & S[Security lab]
  N & G & S --> R[Report]
```

`JavaScript` `Node.js`

[Open](https://maddixtools.vercel.app) · [Code](https://github.com/maddixmhn/Maddix-tools)

</details>

<details>
<summary><b>DarkWhisper</b></summary>
<br>

<p align="center"><img src="assets/darkwhisper.webp" alt="" width="92%"></p>

A support desk and CRM for your own server. Customers see the chat, strangers a 404, the team comes in through WireGuard. Built on Chatwoot.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  C[Customer] --> W[Chat] --> D[(Desk)]
  X[Stranger] --> N[404]
  T[Team] --> G[WireGuard] --> D
```

`Ruby` `Vue` `WireGuard`

[Open](https://whisker-site.vercel.app) · [Code](https://github.com/maddixmhn/DarkWhisper)

</details>

<details>
<summary><b>MaddixSuite</b></summary>
<br>

Diagnose, repair, back up and secure Windows and Linux.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  S[System] --> D[Diagnose] --> R[Repair] --> B[Back up] --> H[Harden] --> D
```

`PowerShell` `Bash`

[Code](https://github.com/maddixmhn/MaddixSuite)

</details>

<details>
<summary><b>Project Aurora</b></summary>
<br>

A web platform on Azure, built with Terraform and Ansible.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  C[Commit] --> P[terraform plan] --> Y{Review} --> A[apply] --> V[Virtual network, machines, balancer] --> N[Ansible] --> M[Monitoring]
```

`Terraform` `Ansible` `Azure`

[Code](https://github.com/maddixmhn/Project-Aurora)

</details>

### Web

<details>
<summary><b>Faran</b></summary>
<br>

<p align="center"><img src="assets/faran.webp" alt="" width="92%"></p>

A digital university run by agents, built for a seminar.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  S[Student] --> F[Front desk] --> R{Router}
  R --> E[Education] & L[Library] & M[Money] & H[Health]
  E & L & M & H --> Q[Quality check] --> S
```

`JavaScript` `agents`

[Open](https://faranlms.vercel.app) · [Code](https://github.com/maddixmhn/faranlms)

</details>

<details>
<summary><b>Evaluator</b></summary>
<br>

Measures the agents of a university from outside.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  A[Agents] --> P[Probe] --> J{Score} --> B[Live room]
  O[Professor] --> J
```

`JavaScript` `Android`

[Open](https://x-ray-eval.vercel.app) · [Code](https://github.com/maddixmhn/x-ray)

</details>

<details>
<summary><b>maddix.ir</b></summary>
<br>

My own site: a city of projects with an assistant.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  V[Visitor] --> C[City of projects] --> A[Assistant] --> K[(Knowledge)]
  C --> L[Live status]
```

`JavaScript` `Three.js` `Workers`

[Open](https://maddix.ir)

</details>

<details>
<summary><b>Balerion</b></summary>
<br>

<p align="center"><img src="assets/balerion.webp" alt="" width="92%"></p>

A bilingual website with a React front and a Django API.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  R[React] --> J[JWT] --> D[Django API] --> P[(Database)]
```

`React` `Django` `JWT`

[Open](https://dashyar.vercel.app) · [Code](https://github.com/maddixmhn/balerion)

</details>

<details>
<summary><b>Dreamfyre</b></summary>
<br>

<p align="center"><img src="assets/dreamfyre.webp" alt="" width="92%"></p>

An animated one-page portfolio template.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  C[Content] --> S[Scenes] --> P[One page]
```

`React` `TypeScript`

[Open](https://vermitor.vercel.app) · [Code](https://github.com/maddixmhn/dreamfyre)

</details>

<details>
<summary><b>Soudaye Parvaz</b></summary>
<br>

<p align="center"><img src="assets/soudaye.webp" alt="" width="92%"></p>

A travel site in Persian.

```mermaid
%%{init: {'theme':'dark','themeVariables':{'primaryColor':'#141414','primaryBorderColor':'#6b6b6b','primaryTextColor':'#fafafa','lineColor':'#1fb584','clusterBkg':'#0a0a0a','clusterBorder':'#333333'}}}%%
flowchart LR
  T[Tours] --> S[Search] --> B[Request]
```

`React` `TypeScript`

[Open](https://soudaye-parvaz.vercel.app) · [Code](https://github.com/maddixmhn/soudaye-parvaz)

</details>

## Numbers

Drawn every day from the data of GitHub.

<p align="center"><img src="assets/gen/growth.svg" alt="Growth: contributions each month since the first year" width="100%"></p>

<p align="center"><img src="assets/gen/benchmark.svg" alt="Benchmark: the last 90 days against the 90 before" width="100%"></p>

<p align="center"><img src="assets/gen/visits.svg" alt="Visits of my repositories" width="100%"></p>

## Activity

<p align="center"><img src="profile-3d-contrib/profile-night-rainbow.svg" alt="3D contribution graph" width="95%"></p>
<p align="center"><img src="https://github-readme-activity-graph.vercel.app/graph?username=maddixmhn&bg_color=0a0a0a&color=fafafa&line=1fb584&point=fafafa&area=true&hide_border=true" alt="Activity of the last month" width="95%"></p>
<p align="center">
  <img src="https://github-readme-stats-anuraghazra1.vercel.app/api?username=maddixmhn&show_icons=true&hide_border=true&hide_rank=true&bg_color=0a0a0a&title_color=fafafa&text_color=cfcfcf&icon_color=1fb584" alt="GitHub statistics" height="165">
  <img src="https://github-readme-stats-anuraghazra1.vercel.app/api/top-langs/?username=maddixmhn&layout=compact&hide_border=true&bg_color=0a0a0a&title_color=fafafa&text_color=cfcfcf" alt="Most used languages" height="165">
</p>
<p align="center"><img src="https://streak-stats.demolab.com/?user=maddixmhn&background=0a0a0a&hide_border=true&stroke=2a2a2a&ring=1fb584&fire=1fb584&currStreakLabel=1fb584&currStreakNum=fafafa&sideNums=fafafa&sideLabels=cfcfcf&dates=8f8f8f" alt="Streak"></p>
<p align="center"><img src="profile-3d-contrib/profile-night-view.svg" alt="3D contribution graph, a new theme every day" width="95%"></p>

## What I work with

<p align="center"><img src="https://skillicons.dev/icons?i=linux,docker,kubernetes,terraform,ansible,azure,aws,githubactions,gitlab,nginx,prometheus,grafana,postgres,redis,mongodb,python,go,ts,js,nodejs,bash,git&perline=11&theme=dark" alt="Linux, Docker, Kubernetes, Terraform, Ansible, Azure, AWS and more"></p>

<details>
<summary><b>About</b></summary>
<br>

```text
███╗   ███╗ █████╗ ██████╗ ██████╗ ██╗██╗  ██╗
████╗ ████║██╔══██╗██╔══██╗██╔══██╗██║╚██╗██╔╝
██╔████╔██║███████║██║  ██║██║  ██║██║ ╚███╔╝
██║╚██╔╝██║██╔══██║██║  ██║██║  ██║██║ ██╔██╗
██║ ╚═╝ ██║██║  ██║██████╔╝██████╔╝██║██╔╝ ██╗
╚═╝     ╚═╝╚═╝  ╚═╝╚═════╝ ╚═════╝ ╚═╝╚═╝  ╚═╝
 CI/CD · Kubernetes · Linux · Agents · Security
```

```yaml
maddix:
  name: "maddix"
  role: "DevOps engineer, cloud architect"
  location: "Iran"
  focus:
    - pipelines that prove before they ship
    - Kubernetes and Linux in production
    - infrastructure as code
    - agents that work without being asked
  learning: [Go, cloud security]
  belief: "Reliable systems through clean architecture and automation"
```

</details>

<details>
<summary><b>Links</b></summary>
<br>

<p align="center">
  <a href="https://maddix.ir"><img src="https://img.shields.io/badge/maddix.ir-0a0a0a?style=for-the-badge&logo=vercel&logoColor=white" alt="maddix.ir"></a>
  <a href="https://gitlab.com/maddixmhn"><img src="https://img.shields.io/badge/GitLab-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white" alt="GitLab"></a>
</p>

</details>

<details>
<summary><b>Workflow files of this page</b></summary>
<br>

- [`profile-stats.yml`](.github/workflows/profile-stats.yml): terminal, workflow, growth, benchmark, visits
- [`profile-3d.yml`](.github/workflows/profile-3d.yml): 3D graphs

</details>

<p align="center"><sub>This page redraws itself every day.</sub></p>
