# AI Research

> **EN:** Research and synthesize information by topic | **VI:** Tìm và tổng hợp thông tin theo chủ đề
> **Target Users / Đối tượng:** Researchers / Người nghiên cứu | **Group:** Tiềm năng | **Categories:** `Popular, Data & Analytics, Education`

Research and synthesize information by topic. Tìm và tổng hợp thông tin theo chủ đề.

---

## When to Use / Khi nào sử dụng

- Người dùng cần **tìm và tổng hợp thông tin theo chủ đề** học thuật, thị trường, chính sách hoặc công nghệ.
- Cần **xác định phạm vi câu hỏi nghiên cứu (Research Question Scoping)** trước khi đi sâu thu thập tài liệu.
- Cần **đối chiếu đa nguồn (Source Triangulation)** để kiểm tra tính nhất quán giữa các báo cáo, bài báo khoa học hoặc số liệu thực nghiệm.
- Cần lập **ma trận tổng hợp (Synthesis Matrix)**, **bảng bằng chứng (Evidence Table)** hoặc phát hiện **khoảng trống tri thức (Knowledge Gaps)** để đề xuất hướng nghiên cứu tiếp theo.
- Không kích hoạt cho các câu hỏi tra cứu định nghĩa đơn lẻ không cần tổng hợp hay kiểm chứng nguồn.

## Workflow / Quy trình thực hiện

1. **Định hình phạm vi câu hỏi (Research Question Scoping)**
2. **Thu thập & Đối chiếu đa nguồn (Source Triangulation)**
3. **Chấm điểm độ tin cậy nguồn (Credibility Grading)**
4. **Xây dựng Ma trận tổng hợp (Synthesis Matrix)**
5. **Tổng hợp điều hành & Xác định Khoảng trống tri thức (Knowledge Gaps)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-research/SKILL.md](./skills/ai-research/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-research/references/templates.md](./skills/ai-research/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-research.git
```

### Antigravity (Plugin)
Copy `ai-research/` into your plugins directory / Chép thư mục `ai-research/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-research\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-research/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-research/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-research/SKILL.md` and bilingual templates in `skills/ai-research/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng cần tìm và tổng hợp thông tin theo chủ đề học thuật, thị trường, chính sách hoặc công nghệ"*
- *"Cần xác định phạm vi câu hỏi nghiên cứu (Research Question Scoping) trước khi đi sâu thu thập tài liệu"*
- *"Cần đối chiếu đa nguồn (Source Triangulation) để kiểm tra tính nhất quán giữa các báo cáo, bài báo khoa học hoặc số liệu thực nghiệm"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
