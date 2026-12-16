# Poteto Agentic Playbook

[![Organization](https://img.shields.io/badge/org-mozhulabs-0ea5e9)](https://mz-draft.github.io/) [![GitHub Org](https://img.shields.io/badge/github-mz--draft-111827?logo=github)](https://github.com/mz-draft)


An open-source Agent Skill for clearer requirements, leaner AI agents and bots, and higher-trust engineering.

一个开放源代码的 Agent Skill，用于更清晰地澄清需求、设计更精简的 AI Agent / Bot，以及进行更高信任度的软件工程。

## 中文

### 简介

`poteto-agentic-playbook` 面向以下场景：

- **工作流自动化**：从目标出发设计更短、更可靠的流程。
- **模糊需求澄清**：先复述对齐，再用单问反向采访补齐关键信息。
- **AI Agent / Bot 设计**：补齐领域术语，定义职责边界与 Anti-Jobs。
- **高可靠性 AI 编程与重构**：用架构、API、确定性检查和运行时验证建立信任。

Skill 包含六个核心阶段：

1. Outcome First（苹果派而非菜谱）
2. Paraphrase Before Acting（复述对齐）
3. Reverse Interview（单问反向采访）
4. Vocabulary Bridging（术语补齐）
5. Poteto Mode & Anti-Jobs（减法与禁忌清单）
6. Inverted Pyramid of Trust（高信任工程，仅编程任务）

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

以下命令均从本仓库根目录执行。将 `poteto-agentic-playbook` 复制到目标目录后，确认存在 `poteto-agentic-playbook/SKILL.md`。

#### 项目级：`.agents/skills/`

把 Skill 安装到某个项目的 `.agents/skills/` 目录：

```bash
mkdir -p <your-project>/.agents/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.agents/skills/
```

安装后的入口文件：

```text
<your-project>/.agents/skills/poteto-agentic-playbook/SKILL.md
```

#### 用户级：`~/.gemini/config/skills/`

把 Skill 安装到当前用户的 Gemini 配置目录：

```bash
mkdir -p ~/.gemini/config/skills
cp -R .agents/skills/poteto-agentic-playbook ~/.gemini/config/skills/
```

安装后的入口文件：

```text
~/.gemini/config/skills/poteto-agentic-playbook/SKILL.md
```

> 如果当前不在仓库根目录，请把命令中的 `.agents/skills/poteto-agentic-playbook` 替换为仓库的绝对路径。

### 手动触发

在对话中使用以下命令显式调用：

```text
/poteto-agentic-playbook
```

可以附带任务，例如：

```text
/poteto-agentic-playbook 帮我梳理这个自动化工作流的需求，并给出实现与验收步骤。
```

Agent 也可能根据 `SKILL.md` 中的双语 `description` 自动选择该 Skill；`/poteto-agentic-playbook` 用于需要明确指定的场景。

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

`poteto-agentic-playbook` is an open-source Agent Skill for:

- **Workflow automation**: design shorter, more reliable flows from the desired outcome.
- **Ambiguous requirement clarification**: paraphrase for alignment, then use a single-question reverse interview.
- **AI agent and bot design**: bridge domain vocabulary, define boundaries, and maintain Anti-Jobs.
- **High-reliability AI coding and refactoring**: build trust through architecture, APIs, deterministic checks, and runtime verification.

The Skill packages six core stages:

1. Outcome First (Ask for the apple pie, not the recipe)
2. Paraphrase Before Acting
3. Reverse Interview (strictly one question at a time)
4. Vocabulary Bridging
5. Poteto Mode & Anti-Jobs
6. Inverted Pyramid of Trust (coding tasks only)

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

Run these commands from the repository root. After copying, verify that `poteto-agentic-playbook/SKILL.md` exists.

#### Project level: `.agents/skills/`

Install the Skill into a project's `.agents/skills/` directory:

```bash
mkdir -p <your-project>/.agents/skills
cp -R .agents/skills/poteto-agentic-playbook <your-project>/.agents/skills/
```

Installed entry point:

```text
<your-project>/.agents/skills/poteto-agentic-playbook/SKILL.md
```

#### User level: `~/.gemini/config/skills/`

Install the Skill into the current user's Gemini configuration directory:

```bash
mkdir -p ~/.gemini/config/skills
cp -R .agents/skills/poteto-agentic-playbook ~/.gemini/config/skills/
```

Installed entry point:

```text
~/.gemini/config/skills/poteto-agentic-playbook/SKILL.md
```

> If you are not in the repository root, replace `.agents/skills/poteto-agentic-playbook` with the absolute path to the Skill directory.

### Manual Trigger

Invoke the Skill explicitly with:

```text
/poteto-agentic-playbook
```

You can attach a task, for example:

```text
/poteto-agentic-playbook Clarify this workflow automation request and propose implementation and acceptance steps.
```

The Agent may also select the Skill automatically from the bilingual `description` in `SKILL.md`; `/poteto-agentic-playbook` is for explicit invocation.

### Reference Documents

- [`SKILL.md`](.agents/skills/poteto-agentic-playbook/SKILL.md): six-stage workflow and Gotchas.
- [`references/prompting-patterns.md`](.agents/skills/poteto-agentic-playbook/references/prompting-patterns.md): four reusable interaction templates, including Paraphrase Before Acting, Reverse Interview, Vocabulary Bridging, and the Bot Anti-Jobs list plus Friction/Waste audit checklist.
- [`references/high-trust-engineering.md`](.agents/skills/poteto-agentic-playbook/references/high-trust-engineering.md): Inverted Pyramid of Trust checklist and decision tree for handling agent mistakes.

### Credits and Disclaimer

This project is inspired by public sharing from **Lauren Tan / @poteto** about agentic workflows, prompting patterns, and high-trust engineering.

This repository is an **independent methodology reconstruction** and contains no original closed-source code from Lauren Tan / @poteto or any other project. Names and public concepts are referenced only to credit the inspiration.

This project is licensed under the MIT License.
