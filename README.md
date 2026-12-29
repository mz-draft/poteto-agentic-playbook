# Poteto Agentic Playbook

[![Organization](https://img.shields.io/badge/org-mozhulabs-0ea5e9)](https://mz-draft.github.io/) [![GitHub Org](https://img.shields.io/badge/github-mz--draft-111827?logo=github)](https://github.com/mz-draft)

An open-source Agent Skill for clearer requirements, leaner AI agents and bots, and higher-trust engineering.

一个开源 Agent Skill：把需求讲清楚，把 AI Agent / Bot 设计得更精简，把软件工程做得更可信。

## 中文

### 简介

`poteto-agentic-playbook` 适用于四类场景：

- **工作流自动化**：从期望的结果出发，设计更短、更可靠的流程。
- **模糊需求澄清**：先复述对齐，再用「一次只问一个问题」的反向采访补齐关键信息。
- **AI Agent / Bot 设计**：补齐领域术语，划定职责边界，写下 Anti-Jobs（绝不该做的事）。
- **高可靠性的 AI 编程与重构**：用架构、API、确定性检查与运行时验证建立信任。

### 六个核心阶段

1. **Outcome First（苹果派而非菜谱）** —— 先定义最终结果、约束与可接受的取舍，再讨论步骤。
2. **Paraphrase Before Acting（复述对齐）** —— 动手前用自己的话复述目标、成功标准与非目标，暴露假设与矛盾。
3. **Reverse Interview（单问反向采访）** —— 需要澄清时一次只问一个最高价值的问题；答案不能再改变结果时就停止。
4. **Vocabulary Bridging（术语补齐）** —— 选定 3–5 个关键术语，各用一句白话定义，并在全流程中保持一致。
5. **Poteto Mode & Anti-Jobs（减法与禁忌清单）** —— 用最小完整干预解决问题，先减后加；写下 Agent 绝不该做的事，并审计摩擦与浪费。
6. **Inverted Pyramid of Trust（高信任工程，仅编程任务）** —— 信任层级由高到低：架构 / API 设计、确定性检查、运行时验证、自然语言规则；先修更高层。

### 仓库结构

```text
poteto-agentic-playbook/
├── .agents/
│   └── skills/
│       └── poteto-agentic-playbook/
│           ├── SKILL.md
│           └── references/
│               ├── prompting-patterns.md
│               └── high-trust-engineering.md
├── README.md
├── LICENSE
└── .gitignore
```

### 安装

以下命令均从本仓库根目录执行。复制完成后，请确认目标目录中存在 `poteto-agentic-playbook/SKILL.md`。

#### 项目级：`.agents/skills/`

把 Skill 放进项目的 `.agents/skills/` 目录（DeepSeek Harness 等兼容 Agent 会自动发现）：

```bash
mkdir -p <your-project>/.agents/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.agents/skills/
```

#### DeepSeek Harness（DSH）

DSH 会从以下位置发现 Skill：

| 范围 | 目录 |
|---|---|
| 项目级 | `<project>/.dsh/skills/`、`<project>/.agents/skills/` |
| 用户级 | `~/.dsh/skills/`、`~/.agents/skills/` |

每个 Skill 是一个目录，入口为 `SKILL.md`。安装到用户级（所有工作区都可用）：

```bash
mkdir -p ~/.dsh/skills
cp -R .agents/skills/poteto-agentic-playbook ~/.dsh/skills/
```

安装到项目级（只在该项目可用，二选一）：

```bash
mkdir -p <your-project>/.dsh/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.dsh/skills/
# 或者
mkdir -p <your-project>/.agents/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.agents/skills/
```

装好后新开一个会话即可。DSH 会根据 `SKILL.md` 里的描述自动选用；也可以在对话中直接点名「poteto-agentic-playbook」或描述对应场景。

#### 用户级：其他 Agent（如 Gemini）

把 Skill 安装到当前用户的 Gemini 配置目录：

```bash
mkdir -p ~/.gemini/config/skills
cp -R .agents/skills/poteto-agentic-playbook ~/.gemini/config/skills/
```

> 如果当前不在仓库根目录，请把命令中的 `.agents/skills/poteto-agentic-playbook` 换成仓库的绝对路径。

### 手动触发

在支持点名或斜杠调用的宿主中，可以显式调用：

```text
/poteto-agentic-playbook
```

也可以附带任务，例如：

```text
/poteto-agentic-playbook 帮我梳理这个自动化工作流的需求，并给出实现与验收步骤。
```

Agent 也可能根据 `SKILL.md` 中的双语 `description` 自动选用该 Skill；显式调用用于需要明确指定的场景。

### 参考文档

- [`SKILL.md`](.agents/skills/poteto-agentic-playbook/SKILL.md)：六阶段主流程与 Gotchas。
- [`references/prompting-patterns.md`](.agents/skills/poteto-agentic-playbook/references/prompting-patterns.md)：4 个可复用交互模板，包括 Paraphrase Before Acting、Reverse Interview、Vocabulary Bridging，以及 Bot Anti-Jobs 与 Friction/Waste 审计清单。
- [`references/high-trust-engineering.md`](.agents/skills/poteto-agentic-playbook/references/high-trust-engineering.md)：Inverted Pyramid of Trust 检查清单与 Agent 错误处理决策树。

### Credits 与免责声明

本项目的灵感来自 **Lauren Tan / @poteto** 关于 agentic workflows、prompting patterns 与 high-trust engineering 的公开分享。

本仓库是**独立的方法论重构**，不包含 Lauren Tan / @poteto 或任何其他项目的原始闭源代码。引用其姓名与公开概念仅用于致谢灵感来源。

本项目采用 MIT License。

---

## English

### Overview

`poteto-agentic-playbook` is an open-source Agent Skill for four situations:

- **Workflow automation**: design shorter, more reliable flows from the desired outcome.
- **Ambiguous requirement clarification**: paraphrase for alignment, then use a single-question reverse interview to fill the gaps.
- **AI agent and bot design**: bridge domain vocabulary, define boundaries, and maintain Anti-Jobs.
- **High-reliability AI coding and refactoring**: build trust through architecture, APIs, deterministic checks, and runtime verification.

### Six Core Stages

1. **Outcome First** (ask for the apple pie, not the recipe) — define the finished result, constraints, and acceptable trade-offs before discussing steps.
2. **Paraphrase Before Acting** — restate the goal, success criteria, and non-goals in your own words; surface assumptions and contradictions before acting.
3. **Reverse Interview** — when clarification is needed, ask exactly one highest-leverage question at a time, and stop when the answer can no longer change the outcome.
4. **Vocabulary Bridging** — choose 3–5 key terms, define each in one plain-language sentence, and use them consistently throughout.
5. **Poteto Mode & Anti-Jobs** — apply the smallest complete intervention and subtract before adding; record what the agent must never do and audit friction and waste.
6. **Inverted Pyramid of Trust** (coding tasks only) — trust layers, highest leverage first: architecture / API cleanliness, deterministic checks, runtime verification, natural-language rules.

### Repository Layout

```text
poteto-agentic-playbook/
├── .agents/
│   └── skills/
│       └── poteto-agentic-playbook/
│           ├── SKILL.md
│           └── references/
│               ├── prompting-patterns.md
│               └── high-trust-engineering.md
├── README.md
├── LICENSE
└── .gitignore
```

### Installation

Run these commands from the repository root. After copying, verify that `poteto-agentic-playbook/SKILL.md` exists in the target directory.

#### Project level: `.agents/skills/`

Place the Skill in a project's `.agents/skills/` directory (discovered automatically by DeepSeek Harness and other compatible agents):

```bash
mkdir -p <your-project>/.agents/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.agents/skills/
```

#### DeepSeek Harness (DSH)

DSH discovers Skills in these locations:

| Scope | Directory |
|---|---|
| Project | `<project>/.dsh/skills/`, `<project>/.agents/skills/` |
| User | `~/.dsh/skills/`, `~/.agents/skills/` |

Each Skill is a directory whose entry point is `SKILL.md`. Install at user level (available in every workspace):

```bash
mkdir -p ~/.dsh/skills
cp -R .agents/skills/poteto-agentic-playbook ~/.dsh/skills/
```

Install at project level (available in that project only; pick one):

```bash
mkdir -p <your-project>/.dsh/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.dsh/skills/
# or
mkdir -p <your-project>/.agents/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.agents/skills/
```

Then start a new session. DSH selects the Skill from its `description` when it fits; you can also name `poteto-agentic-playbook` explicitly or describe the matching scenario.

#### User level: other agents (e.g. Gemini)

Gemini reads user skills from `~/.gemini/config/skills/`:

```bash
mkdir -p ~/.gemini/config/skills
cp -R .agents/skills/poteto-agentic-playbook ~/.gemini/config/skills/
```

> If you are not in the repository root, replace `.agents/skills/poteto-agentic-playbook` with the absolute path to the Skill directory.

### Manual Trigger

In hosts that support naming or slash invocation, call the Skill explicitly:

```text
/poteto-agentic-playbook
```

You can attach a task, for example:

```text
/poteto-agentic-playbook Clarify this workflow automation request and propose implementation and acceptance steps.
```

The Agent may also select the Skill automatically from the bilingual `description` in `SKILL.md`; explicit invocation is for cases that need to be unambiguous.

### Reference Documents

- [`SKILL.md`](.agents/skills/poteto-agentic-playbook/SKILL.md): the six-stage workflow and Gotchas.
- [`references/prompting-patterns.md`](.agents/skills/poteto-agentic-playbook/references/prompting-patterns.md): four reusable interaction templates — Paraphrase Before Acting, Reverse Interview, Vocabulary Bridging — plus the Bot Anti-Jobs list and Friction/Waste audit checklist.
- [`references/high-trust-engineering.md`](.agents/skills/poteto-agentic-playbook/references/high-trust-engineering.md): Inverted Pyramid of Trust checklist and a decision tree for handling agent mistakes.

### Credits and Disclaimer

Inspired by public sharing from **Lauren Tan / @poteto** about agentic workflows, prompting patterns, and high-trust engineering.

This repository is an **independent methodology reconstruction** and contains no original closed-source code from Lauren Tan / @poteto or any other project. Names and public concepts are referenced only to credit the inspiration.

Licensed under the MIT License.
