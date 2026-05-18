const n=`---
slug: error-helper
title: AI错题解析助手
role: 独立策划
period: 2026.01 — 至今
summary: 针对传统教育AI"直接给答案"的痛点，确立"授人以渔"的苏格拉底式引导理念，设计双模型异步协作架构。
highlights:
  - label: 苏格拉底式
    desc: 启发式引导而非给答案
  - label: 双模型
    desc: GLM-4V + DeepSeek-V3
  - label: CoT约束
    desc: 思维链强制推理路径
---

## 痛点发现

传统教育 AI 的核心问题是**直接给答案**——学生抄完就走，没有学习过程。真正的学习需要"授人以渔"——引导学生自己找到答案。

## 方案设计

确立苏格拉底式引导理念：AI 不是答案机，而是教练。设计"考点拆解 → 反问引导"的标准化交互路径。

架构上选择"**智谱 GLM-4V + DeepSeek-V3**"双模型异步协作：GLM-4V 负责图像理解（识别题目中的图表、公式、手写内容），DeepSeek-V3 负责深度推理（分析考点、生成引导式提问）。

## 验证实现

- 引入**思维链（CoT）**约束，强制 AI 按标准化路径交互，避免跳过引导直接给答案
- 编写并持续迭代引导式 Prompt，实现多轮、启发式对话
- 正在规划基于 **RAG** 的本地知识库搭建，提升解析专业性

## 当前状态

项目持续迭代中。下一步计划：RAG 知识库集成 + 用户学习路径追踪。

**技术栈**: GLM-4V, DeepSeek-V3, Prompt Engineering (CoT), Dify, RAG
`;export{n as default};
