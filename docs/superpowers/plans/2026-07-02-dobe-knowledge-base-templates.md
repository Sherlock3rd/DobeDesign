# dobe Knowledge Base Templates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create the local `knowledge/` and `brain/` template structure defined by the dobe knowledge base design spec.

**Architecture:** This is a documentation-only implementation. `knowledge/sources/` preserves raw source snapshots, `knowledge/categories/` stores sourced summaries, `knowledge/design-evidence.md` links design conclusions back to evidence, and `brain/core_pillars.md` tracks long-term project pillars.

**Tech Stack:** Markdown files in the existing dobe workspace on Windows PowerShell. No application runtime, package manager, or test framework is required.

---

## File Structure

- Create: `knowledge/index.md` as the knowledge source registry.
- Create: `knowledge/design-evidence.md` as the design evidence table.
- Create: `knowledge/sources/README.md` as the source snapshot intake guide.
- Create directories: `knowledge/sources/feishu/` and `knowledge/sources/meetings/` for future snapshots.
- Create: `knowledge/categories/README.md` as the category guide.
- Create: `knowledge/categories/world.md` for world and tone summaries.
- Create: `knowledge/categories/core-gameplay.md` for gameplay loop summaries.
- Create: `knowledge/categories/x-module.md` for one-day X module summaries.
- Create: `knowledge/categories/slg-interface.md` for X-to-SLG interface summaries.
- Create: `knowledge/categories/version-plan.md` for version scope summaries.
- Create: `knowledge/categories/economy-resource.md` for economy and resource summaries.
- Create: `knowledge/categories/role-unit.md` for role, unit, and faction summaries.
- Create: `knowledge/categories/open-questions.md` for unresolved and conflicting information.
- Create: `brain/core_pillars.md` for dobe core pillars.
- Modify: `docs/dobe_glossary.md` to add any template-level terms missing from the glossary.
- Modify: `session/session.md` to record template creation.

### Task 1: Create Knowledge Directories

**Files:**
- Create directory: `knowledge/`
- Create directory: `knowledge/sources/`
- Create directory: `knowledge/sources/feishu/`
- Create directory: `knowledge/sources/meetings/`
- Create directory: `knowledge/categories/`
- Create directory: `brain/`

- [ ] **Step 1: Create directories**

Run:

```powershell
New-Item -ItemType Directory -Force -Path knowledge,knowledge\sources,knowledge\sources\feishu,knowledge\sources\meetings,knowledge\categories,brain
```

Expected: directories exist in the workspace.

- [ ] **Step 2: Verify directories**

Run:

```powershell
Test-Path knowledge; Test-Path knowledge\sources\feishu; Test-Path knowledge\sources\meetings; Test-Path knowledge\categories; Test-Path brain
```

Expected: each line prints `True`.

### Task 2: Create Source Registry And Evidence Files

**Files:**
- Create: `knowledge/index.md`
- Create: `knowledge/design-evidence.md`
- Create: `knowledge/sources/README.md`

- [ ] **Step 1: Create `knowledge/index.md`**

Create a Markdown table with columns for source ID, title, type, original link, snapshot path, import time, categories, status, and notes.

- [ ] **Step 2: Create `knowledge/design-evidence.md`**

Create a Markdown table with columns for design conclusion, scope, evidence strength, sources, affected modules, and notes.

- [ ] **Step 3: Create `knowledge/sources/README.md`**

Create the source snapshot rules and reusable snapshot template from the design spec.

- [ ] **Step 4: Verify registry files**

Run:

```powershell
Test-Path knowledge\index.md; Test-Path knowledge\design-evidence.md; Test-Path knowledge\sources\README.md
```

Expected: each line prints `True`.

### Task 3: Create Category Templates

**Files:**
- Create: `knowledge/categories/README.md`
- Create: `knowledge/categories/world.md`
- Create: `knowledge/categories/core-gameplay.md`
- Create: `knowledge/categories/x-module.md`
- Create: `knowledge/categories/slg-interface.md`
- Create: `knowledge/categories/version-plan.md`
- Create: `knowledge/categories/economy-resource.md`
- Create: `knowledge/categories/role-unit.md`
- Create: `knowledge/categories/open-questions.md`

- [ ] **Step 1: Create category guide**

Create `knowledge/categories/README.md` explaining that every summary must cite sources and uncertain material belongs in `open-questions.md`.

- [ ] **Step 2: Create category files**

Create each category file with sections: `当前结论`, `可用设计依据`, `待确认`, and `来源索引`.

- [ ] **Step 3: Verify category files**

Run:

```powershell
Get-ChildItem knowledge\categories -File | Select-Object Name
```

Expected: the output lists the guide and eight category files.

### Task 4: Create Brain Core Pillars Template

**Files:**
- Create: `brain/core_pillars.md`

- [ ] **Step 1: Create core pillars document**

Create `brain/core_pillars.md` with a status section, pillar template, candidate pillar list, evidence rules, and update rules.

- [ ] **Step 2: Verify brain file**

Run:

```powershell
Test-Path brain\core_pillars.md
```

Expected: prints `True`.

### Task 5: Sync Glossary And Session

**Files:**
- Modify: `docs/dobe_glossary.md`
- Modify: `session/session.md`

- [ ] **Step 1: Update glossary**

Add terms for `证据强度`, `来源索引`, and `待确认信息` if absent.

- [ ] **Step 2: Update session**

Add the created knowledge and brain files to the work environment list, and append a submission ledger entry for template creation.

- [ ] **Step 3: Verify no placeholder markers**

Run:

```powershell
rg "T[O]DO|T[B]D|PLACE[H]OLDER|待[补]全" .
```

Expected: no matches.

- [ ] **Step 4: Check IDE diagnostics**

Use the IDE diagnostics tool for modified Markdown files.

Expected: no new diagnostics.
