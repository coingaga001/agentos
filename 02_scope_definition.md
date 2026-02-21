# AgentOS v0.1 Scope Definition

## 1) 版本目标与交付形态

AgentOS v0.1 的目标是交付一个可安装、可执行、可验证的 npm CLI 工具，命令名为 `agentos`。

本版本仅交付 CLI，不提供可编程 SDK/API，不提供 Web UI。

---

## 2) 核心功能列表（In Scope）

### 2.1 `agentos init <project-name>`
- 创建最小项目结构（目录和必需文件）。
- 写入内置 `constitution`（规则约束基线）。
- 写入内置 `optimization_function`（决策优先级基线）。
- 生成最小可读的项目 `README`（包含使用说明与约束）。

### 2.2 `agentos validate`
- 校验项目目录结构是否符合约定。
- 校验必需文件是否存在且可读。
- 执行基础规则检查（轻量实现，不使用重型 AST）。
- 输出明确的通过/失败结果和可理解的错误信息。

### 2.3 基础规则检查（最小集）
- 检查“结构存在性”类规则（必需目录/文件）。
- 检查“明显违规”类规则（可用路径或文本级策略实现）。
- 规则结果必须稳定（相同输入下输出一致）。

---

## 3) 非目标列表（Out of Scope for v0.1）

以下内容明确不在 v0.1 范围内：
- 不做复杂度平台（复杂度预算、趋势面板等）。
- 不做 Prompt 管理系统。
- 不做图形界面（Web/桌面 UI）。
- 不做多角色编排平台（Architect/Reviewer 调度系统）。
- 不做大规模 AST/语义分析引擎。
- 不做跨语言通用支持（首版默认 Node/TS 生态）。

---

## 4) 最小可运行能力（MVP）与验收标准

### 4.1 MVP 能力定义
满足以下最小能力即可认定 v0.1 可运行：
1. 用户可通过 npm 方式安装或 `npx` 运行 `agentos`。
2. `agentos init demo` 可在空目录生成规范化项目骨架。
3. `agentos validate` 对正确结构返回成功。
4. 人为破坏结构后，`agentos validate` 返回失败并给出明确错误。

### 4.2 DoD（Definition of Done）
- 命令帮助可用：`agentos --help`、`agentos init --help`、`agentos validate --help`。
- 在干净目录可完成一次端到端流程：`init -> validate(pass) -> 破坏 -> validate(fail)`。
- 错误码和错误文案稳定，不依赖人工解释。
- 包可发布为 npm 版本（建议 `0.1.x`）。

---

## 5) 目标用户（Who）

v0.1 目标用户：
- 使用 Node/TypeScript 进行工程开发的个人开发者。
- 希望用统一结构初始化项目并执行基础架构校验的小团队。
- 需要在 AI/Agent 协作中降低输出漂移、提升结构一致性的使用者。

---

## 6) 使用方式（How）

v0.1 采用 **CLI-only** 方式：
- 通过终端命令使用 `agentos`。
- 通过模板与规则文件驱动项目初始化和校验。
- 不提供运行时库调用接口（即不提供 `import { ... } from "agentos"` 的官方 API）。

---

## 7) 约束与执行原则

- 执行优先级遵循：Correctness > Architecture Integrity > Maintainability > Performance > Speed。
- 先保证可验证、可复现，再考虑功能扩展。
- 实现顺序固定为：`init` -> `validate` -> 基础规则增强。
- 任何新增能力若改变边界，必须先更新本文件并重新冻结范围。