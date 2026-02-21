# AgentOS 模板内容蓝图（v0.1）

## 文档目的

本文件用于定义“模板内容怎么写”，并约束写作顺序、评审标准、冻结条件。  
目标是让模板成为可复用的协议资产，而不是临时文案。

---

## 一、内容资产清单

v0.1 必须完成以下三份模板内容：

1. `.agentos/constitution.md`
2. `.agentos/optimization_function.md`
3. `.agentos/project_structure.md`

---

## 二、每份模板的标准结构

每份模板至少包含以下 6 个区块：

1. **Purpose**：为什么存在，解决什么决策问题。
2. **Scope**：该模板约束哪些行为，不约束哪些行为。
3. **Rules**：规则条目（必须编号）。
4. **Violation Examples**：至少 2 个违规示例。
5. **Recovery Actions**：违规后如何修复。
6. **Validation Mapping**：对应 `validate` 的检查项或错误码。

---

## 三、内容编写顺序（禁止打乱）

### Step 1：先写 Constitution（全局约束）
- 输出：系统级不可突破原则。
- 要求：每条规则可在后续模板中被继承或引用。

### Step 2：再写 Optimization Function（冲突裁决）
- 输出：冲突场景下的统一决策顺序。
- 要求：至少覆盖 3 类冲突（正确性 vs 性能、结构 vs 速度、可维护性 vs 短期交付）。

### Step 3：最后写 Project Structure（结构落地）
- 输出：目录、依赖方向、边界定义。
- 要求：与前两份模板完全一致，不得冲突。

---

## 四、规则设计规范

### 4.1 规则命名
- 使用稳定 Rule ID：`R-001`、`R-002`...
- Rule ID 不随文案微调而变化。

### 4.2 规则可执行性
- 每条规则必须绑定一个检查类型：
  - `file_exists`
  - `dir_exists`
  - `path_pattern`
  - `import_direction`
  - `naming_convention`

### 4.3 错误输出规范
- 每个规则绑定错误码：`AOS-VAL-XXX`。
- 错误文案格式固定：
  - What failed
  - Why it matters
  - How to fix

---

## 五、内容质量门（评审清单）

在模板冻结前，逐项检查：

- 规则是否无歧义（不同人/Agent解释一致）？
- 规则是否可被 `validate` 检测？
- 是否提供了违规示例与修复动作？
- 三份模板之间是否存在语义冲突？
- 是否避免“口号式表达”，改为可执行描述？

---

## 六、冻结与变更策略

### 冻结条件（v0.1）
- 三份模板都通过质量门检查。
- 至少 2 个样例项目验证通过。
- `validate` 能覆盖关键规则。

### 变更策略
- 模板每次变更都要记录：
  - 变更原因
  - 影响范围
  - 是否影响已有项目
- 重大语义变更需提升模板版本号（如 `0.1.x -> 0.2.0`）。

---

## 七、与代码的映射关系

- 内容来源：`src/templates/defaults.ts`
- 执行入口：`src/commands/init.ts`（写入模板）
- 校验入口：`src/commands/validate.ts`（验证规则）

核心约束：文档定义先于代码实现，代码必须服从文档语义。
