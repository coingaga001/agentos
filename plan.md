# AgentOS 实现流程（内容优先版）

## 核心原则（先内容，后工具）

AgentOS 的核心价值不是 CLI 外壳，而是可复用、可验证、可版本化的协议内容。

执行顺序固定为：
1. 定义内容协议
2. 定义可验证语义
3. 固化为模板
4. 由 CLI 写入与校验
5. 通过 CI 与发布分发

---

## 阶段 1：边界冻结（已完成）

### 目标
- 冻结 v0.1 做什么、不做什么、如何交付。

### 交付
- `02_scope_definition.md`（已作为边界基线）。

---

## 阶段 2：协议内容设计（当前最高优先级）

### 目标
定义 AgentOS 最关键资产：模板内容本身。

### 需要定义的内容对象
1. `constitution.md`：系统级原则与不可突破约束。
2. `optimization_function.md`：冲突决策的优先级与裁决逻辑。
3. `project_structure.md`：结构基线与依赖方向边界。
4. （可选）角色协议模板：Architect / Implementer / Reviewer 的输入输出边界。

### 输出要求
- 每个模板必须包含：目的、规则列表、反例、失败后处理方式。
- 每条规则必须可映射到至少一个校验点（`validate` 可判断）。
- 模板语言先统一（建议英文或双语），避免多版本语义漂移。

---

## 阶段 3：规则语义化与校验映射

### 目标
将“文本规则”转换为“可执行检查”。

### 执行方式
- 建立规则映射表：
  - Rule ID
  - Rule Text
  - Check Type（文件存在/目录关系/import 方向/命名约束）
  - Error Code
  - Error Message Template
- 先实现轻量检查（路径 + 文本模式），暂不引入重型 AST。

### 验收标准
- 同一违规输入，输出稳定一致。
- 错误信息可指导修复，不依赖口头解释。

---

## 阶段 4：模板固化与版本策略

### 目标
把阶段 2 的内容稳定固化到代码模板。

### 对应代码位置
- `src/templates/defaults.ts`

### 要求
- 采用模板版本号（如 `templateVersion: 0.1.0`）管理升级。
- 每次修改模板需记录“变更原因 + 行为影响”。

---

## 阶段 5：CLI 与最小产品闭环

### 已完成基础
- `agentos init <project-name>`：写入模板与骨架。
- `agentos validate`：校验结构与基础规则。

### 当前任务
- 让 `init` 写入“定稿后的高质量模板内容”。
- 让 `validate` 与规则映射表一一对应。

---

## 阶段 6：发布前质量闸门

### 最小闸门
- 本地 smoke：`init -> validate(pass) -> 破坏 -> validate(fail)`。
- CI 至少包含：`build` + 核心命令验证脚本。
- 发布前检查：`npm pack` + 安装可执行验证。

---

## 阶段 7：自举验证（Dogfooding）

### 关键步骤
- 使用 AgentOS 创建并约束 AgentOS 自身开发。

### 判定标准
- 如果 AgentOS 无法稳定约束自身，则模板协议仍不成熟。

---

## v0.2 以后再做

- 复杂度预算与趋势指标。
- 依赖图可视化。
- 高级语义分析（AST/图分析）。

---

## 当前执行重点（本周）

1. 完成模板内容大纲与章节冻结。
2. 完成规则映射表（Rule ID -> Validate Check）。
3. 更新 `src/templates/defaults.ts` 到可用正式文案。
4. 用 2-3 个样例项目验证模板是否能约束行为。

---

## 流程图（内容优先）

```mermaid
flowchart TD
    scopeFreeze[ScopeFreeze] --> contentDesign[ContentDesign]
    contentDesign --> ruleMapping[RuleMapping]
    ruleMapping --> templateFreeze[TemplateFreeze]
    templateFreeze --> cliWriteValidate[InitAndValidate]
    cliWriteValidate --> qualityGate[QualityGate]
    qualityGate --> dogfooding[Dogfooding]
    dogfooding --> release[Release]