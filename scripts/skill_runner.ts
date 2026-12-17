import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-research",
  "title": "AI Research - Research and synthesize information by topic | Tìm và tổng hợp thông tin theo chủ đề",
  "description": "Research and synthesize information by topic. Tìm và tổng hợp thông tin theo chủ đề. Target: Researchers / Người nghiên cứu.",
  "prompts": [
    "Người dùng cần tìm và tổng hợp thông tin theo chủ đề học thuật, thị trường, chính sách hoặc công nghệ",
    "Cần xác định phạm vi câu hỏi nghiên cứu (Research Question Scoping) trước khi đi sâu thu thập tài liệu",
    "Cần đối chiếu đa nguồn (Source Triangulation) để kiểm tra tính nhất quán giữa các báo cáo, bài báo khoa học hoặc số liệu thực nghiệm"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
