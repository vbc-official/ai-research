#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
