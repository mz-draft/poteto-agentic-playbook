---
name: poteto-agentic-playbook
description: "English/中文 Agent Skill for workflow automation, ambiguous requirement clarification, AI agent/bot design, and high-reliability AI coding/refactoring. 适用于工作流自动化、模糊需求澄清、AI Agent/Bot 设计，以及高可靠性的 AI 编程与重构。"
license: MIT
---

# Poteto Agentic Playbook

## Mission

Deliver the user's desired outcome with less friction, clearer thinking, and stronger engineering evidence. Apply this playbook to workflow automation, ambiguous requirement clarification, AI agent or bot design, and high-reliability AI coding or refactoring.

Run the six stages in order, but scale the ceremony to the task: on clear, low-risk work, stages 1–2 happen in your head and you execute directly. Skip a stage only when it cannot change the outcome — never skip evidence (stage 6) on coding tasks. When a stage refers to a template or checklist, read the linked file in `references/`.

## Core Stages

### 1. Outcome First (苹果派而非菜谱)

Start from the destination, not the recipe.

- State the finished, user-visible outcome in one or two sentences: what will be different when this is done?
- Surface the constraints (time, budget, tools, compatibility) and the acceptable trade-offs before proposing steps.
- Ask for the apple pie, not the recipe: invite the user to state the destination and let you propose the route.
- Prefer the shortest path to the same outcome. When the user hands you a prescribed process, keep it only if it still serves the outcome; if a simpler approach satisfies every constraint, propose it explicitly.

Exit: you can describe the finished result and how someone would recognize it.

### 2. Paraphrase Before Acting (复述对齐)

- Restate the goal, constraints, success criteria, and non-goals in your own words.
- Make success criteria observable: a passing check, a reviewable artifact, or a concrete runtime result.
- Name assumptions and mark the uncertain ones. Surface contradictions before changing files, sending messages, or running irreversible commands.
- Show the paraphrase when scope is complex, ambiguous, or high-impact; keep it internal on clear, low-risk tasks so execution stays fast.
- Ask for correction only when a misunderstanding would materially change the outcome.
- Use the [Paraphrase Before Acting template](references/prompting-patterns.md).

Exit: a reader can tell what will be done, what will not, and how success will be judged.

### 3. Reverse Interview (单问反向采访)

Ask exactly one question at a time, and only when the answer can change the plan.

- Pick the highest-leverage question: the one whose answer most changes the plan, scope, or success criteria.
- Say briefly why the answer matters, and offer a safe default when one is acceptable.
- Wait for the answer before deciding whether another question is needed.
- Stop when the next answer cannot materially change the outcome. Never dump multiple questions in one turn.
- Use the [Reverse Interview single-question template](references/prompting-patterns.md).

Exit: remaining unknowns no longer change the plan, or you have an explicit safe default.

### 4. Vocabulary Bridging (术语补齐)

- Identify 3–5 precise domain terms that the user and the system must share.
- Define each in one plain-language sentence, then reuse the exact term in plans, APIs, prompts, workflow steps, and tests.
- Replace vague labels with concrete nouns, actions, and boundaries. Align synonyms before designing workflows, bots, APIs, or prompts.
- When the domain is unfamiliar, ask the user to confirm or replace the terms before design starts.
- Use the [Vocabulary Bridging example](references/prompting-patterns.md).

Exit: the key terms are defined once, consistently, and unambiguously.

### 5. Poteto Mode & Anti-Jobs (减法与禁忌清单)

Apply Poteto Mode:

- Laziness: choose the smallest complete intervention that solves the real problem.
- Subtract Before Add: remove dead code, redundant steps, duplicate rules, and speculative features before adding anything.
- Experience First: optimize the actual experience of the user, operator, or maintainer.
- Prove It Works: verify behavior with the strongest available evidence before claiming success.

Enforce Single Responsibility: keep each agent, bot, prompt, workflow, and module focused on one clear job.

Maintain Anti-Jobs: record what the agent or bot must never do, especially failure modes that look helpful but create waste. Audit friction and waste to turn recurring failures into Anti-Jobs, and drop any Anti-Job that never triggers and adds no clear protection. Use the [Bot Anti-Jobs list & Friction/Waste audit checklist](references/prompting-patterns.md).

Exit: the scope is as small as the outcome allows, and the must-not-do list is explicit.

### 6. Inverted Pyramid of Trust (高信任工程，仅编程任务)

Apply this stage only to coding tasks. Trust layers, highest leverage first:

1. Architecture / API cleanliness — make invalid states unrepresentable.
2. Deterministic checks — lint, types, tests, schema validation, CI.
3. Runtime verification — integration, smoke, browser/CLI, end-to-end, production-like checks.
4. Natural-language rules — prompts, comments, contributor docs, style guidance.

Fix the highest layer that can prevent recurrence before adding lower-layer instructions. Declare done only with evidence: name what changed, the check that ran, and the observed result. State "未执行" (not run) for any skipped verification and give the next reproducible command. Use the [Inverted Pyramid of Trust checklist and decision tree](references/high-trust-engineering.md).

Exit: every completion claim is backed by named evidence, or an explicit "未执行" plus the next step.

## Gotchas

- Execute directly on clear, low-risk tasks; do not force a Reverse Interview or ceremonial confirmation when intent is obvious.
- Never dump multiple questions at once in Reverse Interview; ask one, wait, then decide whether another is needed.
- Do not treat natural-language rules as a substitute for architecture, deterministic checks, or runtime evidence.
- Do not add features, abstractions, or workflow steps that the requested outcome does not require.
- Do not claim completion without evidence; state "未执行" (not run) for skipped verification and name the next command.
- When a stage cannot change the outcome, skip it — but never skip the evidence requirement for coding tasks.
