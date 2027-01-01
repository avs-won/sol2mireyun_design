// 시안 공유 사이트 전체(/ 시안 목록 · /v2 · /v3 · /v4)를 새로 빌드해 교체한다 → GitHub Actions(.github/workflows/deploy-draft.yml)가 실행
// 사용: node scripts/deploy-draft.mjs --user 깃허브계정 --repo 저장소이름 --out gh-pages작업폴더
//
// - 통합 앱 하나를 정적 파일로 내보내 gh-pages 루트에 그대로 놓는다.
// - 예전 v1 시안(/v1/)과 .git · .nojekyll 은 지우지 않는다. 그 밖의 예전 파일(이전 목록 화면 등)은 정리한다.
// - 공개 링크이므로 연락처를 가린 빌드(scripts/build-pages.mjs)를 쓰고,
//   결과물에 실제 연락처가 하나라도 남아 있으면 실패해서 배포를 멈춘다.

import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n) => {
  const i = process.argv.indexOf(`--${n}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const user = arg("user");
const repo = arg("repo");
const out = arg("out") && resolve(arg("out"));
if (!user || !repo || !out) {
  console.error("사용: node scripts/deploy-draft.mjs --user 깃허브계정 --repo 저장소이름 --out 폴더");
  process.exit(1);
}
const base = `/${repo}`;
const site = `https://${user}.github.io${base}`;

/** gh-pages 루트에서 지우지 않고 남겨 둘 것 */
const KEEP = new Set([".git", ".nojekyll", "v1"]);

/**
 * 결과물 어디에도 나오면 안 되는 실제 연락처.
 * 저장소가 공개 상태라 번호를 직접 적지 않고 "연락처처럼 생긴 글자"를 모두 찾는다(입력칸 예시 번호는 제외).
 * 이 컴퓨터에 .env.local 이 있으면 거기 적힌 실제 값도 함께 찾는다.
 */
const SENSITIVE = [
  /(?<!\d)(?!010-0000-0000)0\d{1,3}-\d{3,4}-\d{4}(?!\d)/,
  /\+82-\d{1,3}-\d{3,4}-\d{4}/,
  /tel:\+?\d/,
  /[\w.+-]+@(?:gmail|naver|daum|hanmail)\.(?:com|net)/i,
  /[가-힣]+(?:대로|로)\s?\d+길\s?\d/,
  /[가-힣]+동\s\d+-\d+/,
  /\d+\s[A-Z][a-z]+-(?:daero|ro)\b/,
];
const local = join(root, ".env.local");
if (existsSync(local))
  for (const [, v] of readFileSync(local, "utf8").matchAll(/^(?:NEXT_PUBLIC_(?:CONTACT|DREAM)_\w+|CONTACT_TO_EMAIL)="?([^"\r\n]+)"?/gm))
    for (const s of new Set([v, encodeURIComponent(v), v.replace(/\D/g, "").length >= 9 ? v.replace(/\D/g, "") : v]))
      SENSITIVE.push(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));

/* 1. 연락처를 가린 정적 빌드 → out/ */
const r = spawnSync(process.execPath, [join(root, "scripts/build-pages.mjs"), "--base", base, "--site", site], { stdio: "inherit" });
if (r.status !== 0) process.exit(r.status ?? 1);
const built = join(root, "out");

/* 2. 공유 미리보기 이미지는 확장자가 있어야 GitHub Pages가 image/png 로 보낸다 */
const og = join(built, "opengraph-image");
if (existsSync(og) && statSync(og).isFile()) {
  renameSync(og, `${og}.png`);
  const walk = (d) =>
    readdirSync(d, { withFileTypes: true }).forEach((e) => {
      const p = join(d, e.name);
      if (e.isDirectory()) return walk(p);
      if (!/\.(html|txt)$/.test(e.name)) return;
      const s = readFileSync(p, "utf8");
      if (s.includes("/opengraph-image?")) writeFileSync(p, s.replaceAll("/opengraph-image?", "/opengraph-image.png?"));
    });
  walk(built);
}

/* 3. 공개 전 점검 — 하나라도 걸리면 gh-pages 폴더는 건드리지 않고 멈춘다 */
const leaks = [];
const scan = (d) =>
  readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = join(d, e.name);
    if (e.isDirectory()) return scan(p);
    if (!/\.(html|js|css|txt|json|xml|map)$/.test(e.name)) return;
    const text = readFileSync(p, "utf8");
    for (const re of SENSITIVE) if (re.test(text)) leaks.push(`${p.replace(built, "out")} ← ${re}`);
  });
scan(built);
if (leaks.length) {
  console.error("\n✗ 가려지지 않은 연락처가 있어 배포를 멈춥니다:\n  " + leaks.join("\n  "));
  process.exit(1);
}

/* 4. gh-pages 폴더 교체 (KEEP 목록은 남김) */
if (existsSync(out)) {
  for (const e of readdirSync(out)) if (!KEEP.has(e)) rmSync(join(out, e), { recursive: true, force: true });
}
cpSync(built, out, { recursive: true });
writeFileSync(join(out, ".nojekyll"), "");

console.log(`\n✓ 시안 공유 사이트 준비 완료 → ${out}\n  연락처 마스킹 점검 통과\n  배포 주소: ${site}/  (목록 · /v2/ · /v3/ · /v4/)\n`);
