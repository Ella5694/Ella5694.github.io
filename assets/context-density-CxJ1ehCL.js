const n=`---
title: 上下文信息密度最大化——Generic Agent的第一性原理
date: 2026-04-22
excerpt: 不追求上下文有多长，只追求每个token都在为当前决策服务。对AI PM写PRD和设计Agent的启发。
tags: Agent设计, PRD, 产品设计
---

> 不追求上下文有多长，只追求每个 token 都在为当前决策服务。 — Generic Agent 设计哲学

## 惊人数据

Generic Agent 仅用 2,298 tokens 完成任务，而 OpenClaw 用了 43,321（约 1/19）。这不是因为功能少，而是因为每个 token 都精打细算。

## 核心原则

1. **信息质量 > 信息数量** — 不是给越多背景越好，而是给"刚好够决策"的上下文
2. **9 个原子工具覆盖 95% 场景** — 不是工具越多越好，而是工具越精准越好
3. **每个 token 必须服务于当前决策** — 不堆砌无意义信息

## 对 AI PM 的启发

- **PRD 写作**：不是越长越好，而是"刚好够决策"。好的 PRD 像好的 prompt——精准、无冗余
- **Agent 设计**：不是功能堆砌，而是功能密度。Context 和 Tool 都是资源，都需要优化
- **产品面试**：能说出"上下文信息密度"这个概念本身就是加分项

## 面试话术

> "我理解的 AI 产品设计，和 Generic Agent 的理念很像——不是追求功能堆砌，而是追求每个功能的'信息密度'。就像好的 PM 写 PRD 不是越长越好，而是'刚好够决策'。"

> 来源：[Hello Generic Agent 中文教程](https://datawhalechina.github.io/hello-generic-agent/)
`;export{n as default};
