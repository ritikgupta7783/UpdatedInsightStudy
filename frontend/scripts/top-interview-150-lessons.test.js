import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { lessons } from "../src/data/leetcode/topInterview150Lessons.js";
import { allProblems, publishedProblemIds } from "../src/data/leetcode/topInterview150.js";
import { richLessons } from "../src/data/leetcode/lessons/index.js";

const languages = ["cpp", "python", "java", "javascript"];
const legacyLessonIds = new Set([88, 27, 26, 80]);
const published = allProblems.filter(problem => problem.available).map(problem => problem.id);

assert.equal(new Set(published).size, publishedProblemIds.size, "Published problem IDs should be unique.");
for (const id of publishedProblemIds) {
  assert.ok(allProblems.some(problem => problem.id === id), `Published problem #${id} is missing from the 150-problem catalogue.`);
  assert.ok(lessons[id] || richLessons[id] || legacyLessonIds.has(id), `Published problem #${id} has no lesson implementation or legacy page.`);
}

const richOnly = Object.keys(richLessons).filter(id => !lessons[id]).length;
assert.equal(Object.keys(lessons).length, publishedProblemIds.size - legacyLessonIds.size - richOnly, "Every non-legacy published problem should have lesson data.");

let checkedSnippets = 0;
for (const [idText, lesson] of Object.entries(lessons)) {
  const id = Number(idText);
  assert.equal(lesson.number, id, `Lesson #${id} has a mismatched problem number.`);
  for (const field of ["title", "difficulty", "description", "question", "observation", "brute", "optimized", "revision", "interview", "practice"]) {
    assert.ok(lesson[field], `Lesson #${id} is missing ${field}.`);
  }
  for (const field of ["topics", "examples", "constraints", "hints", "steps", "dryRun", "edgeCases", "mistakes"]) {
    assert.ok(Array.isArray(lesson[field]) && lesson[field].length > 0, `Lesson #${id} has no ${field} content.`);
  }
  for (const method of ["brute", "optimized"]) {
    for (const language of languages) {
      const code = lesson.code?.[method]?.[language];
      assert.equal(typeof code, "string", `Lesson #${id} is missing ${method} ${language} code.`);
      assert.ok(code.trim().length > 0, `Lesson #${id} has empty ${method} ${language} code.`);
      if (language === "javascript") {
        assert.doesNotThrow(() => new Function(code), `Lesson #${id} has invalid JavaScript (${method}).`);
      } else if (language === "python") {
        const result = spawnSync("python", ["-c", "import ast,sys; ast.parse(sys.stdin.read())"], { input: code, encoding: "utf8" });
        assert.equal(result.status, 0, `Lesson #${id} has invalid Python (${method}): ${result.stderr}`);
      } else if (language === "cpp") {
        const result = spawnSync("g++", ["-std=c++17", "-fsyntax-only", "-x", "c++", "-"], { input: "#include <bits/stdc++.h>\nusing namespace std;\n" + code, encoding: "utf8" });
        assert.equal(result.status, 0, `Lesson #${id} has invalid C++ (${method}): ${result.stderr}`);
      } else if (language === "java") {
        const dir = mkdtempSync(join(tmpdir(), "top150-java-"));
        try {
          writeFileSync(join(dir, "Solution.java"), "import java.util.*;\n" + code);
          const result = spawnSync("javac", ["-d", dir, join(dir, "Solution.java")], { encoding: "utf8" });
          assert.equal(result.status, 0, `Lesson #${id} has invalid Java (${method}): ${result.stderr}`);
        } finally {
          rmSync(dir, { recursive: true, force: true });
        }
      }
      checkedSnippets++;
    }
  }
}
// Every published page needs static metadata (for prerendering) and a sitemap entry.
const routeMeta = JSON.parse(readFileSync(new URL("../src/data/routeMeta.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
for (const problem of allProblems.filter(item => item.available)) {
  const path = `/leetcode/top-interview-150/${problem.slug}`;
  assert.ok(routeMeta[path], `${path} has no entry in routeMeta.json.`);
  assert.ok(sitemap.includes(`<loc>https://www.insightstudy.in${path}</loc>`), `${path} is missing from sitemap.xml.`);
}
console.log(`Validated ${Object.keys(lessons).length} lesson records and ${checkedSnippets} code snippets across C++, Python, Java, and JavaScript.`);
