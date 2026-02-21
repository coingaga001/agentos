# Validation Mapping

## Purpose
Map AgentOS rules to executable checks and stable error codes.

## Error Output Contract
- Each validation finding must include: code, target, why, fix.
- Error code format: AOS-VAL-<GROUP>-<NUMBER>.

## Mapping
- R-CTX-001 -> AOS-VAL-CTX-001 -> specs/root/index.md exists.
- R-ARC-002 -> AOS-VAL-S-INT-002 -> forbid domain -> infra imports.
- R-TST-001 -> AOS-VAL-TST-001 -> tests/acceptance directory exists.
- R-TST-002 -> AOS-VAL-TST-002 -> tests/unit directory exists.
- R-TRC-001 -> AOS-VAL-PCI-001 -> PR/CI protocol file exists.

## Notes
- Keep this mapping aligned with src/commands/validate.ts.
- Any new rule must add a mapping before release.
