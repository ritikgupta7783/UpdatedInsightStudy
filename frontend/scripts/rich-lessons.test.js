/* global process */
// Runs every brute and optimized solution in all four languages on the examples and
// random inputs, and checks that the animation traces reach the same answers.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { richLessons } from "../src/data/leetcode/lessons/index.js";

let seed = 7;
const rand = (low, high) => { seed = (seed * 48271) % 2147483647; return low + (seed % (high - low + 1)); };
const javaType = { int: "int", bool: "boolean", string: "String", "int[]": "int[]", "string[]": "String[]", "int[][]": "int[][]", "char[][]": "char[][]" };
const cppType = { int: "int", bool: "bool", string: "string", "int[]": "vector<int>", "string[]": "vector<string>", "int[][]": "vector<vector<int>>", "char[][]": "vector<vector<char>>" };
const braces = (value, char) => Array.isArray(value) ? `{${value.map(item => braces(item, char)).join(",")}}` : char ? `'${value}'` : JSON.stringify(value);
const literal = (type, value, java) => {
  if (!type.endsWith("[]")) return JSON.stringify(value);
  const body = braces(value, type === "char[][]");
  return java ? `new ${javaType[type]}${body}` : body;
};
const run = (command, args, cwd) => execFileSync(command, args, { cwd, encoding: "utf8", maxBuffer: 1 << 26, timeout: 120000 });

function execute(lesson, code, language, cases, dir) {
  const { name, params, returns } = lesson;
  const inPlace = returns === "void";
  if (language === "javascript") {
    const solve = new Function(`${code}\nreturn ${name};`)();
    return cases.map(args => { const copy = structuredClone(args); const result = solve(...copy); return inPlace ? copy[0] : result; });
  }
  if (language === "python") {
    writeFileSync(join(dir, "s.py"), `import json\nfrom typing import List\n${code}\nfor a in json.loads(${JSON.stringify(JSON.stringify(cases))}):\n    r = Solution().${name}(*a)\n    print(json.dumps(${inPlace ? "a[0]" : "r"}))\n`);
    return run("python3", ["-I", "s.py"], dir).trim().split("\n").map(line => JSON.parse(line));
  }
  const java = language === "java";
  const blocks = cases.map((args, index) => {
    const declarations = params.map(([param, type], i) => `${java ? javaType[type] : cppType[type]} ${param} = ${literal(type, args[i], java)};`).join(" ");
    const call = `${java ? "new Solution()." : "Solution()."}${name}(${params.map(([param]) => param).join(", ")})`;
    const body = `${declarations} ${inPlace ? `${call}; emit(${params[0][0]});` : `${java ? "var" : "auto"} r = ${call}; emit(r);`}`;
    return java ? `static void c${index}() { ${body} }` : `void c${index}() { ${body} }`;
  });
  const calls = cases.map((_, index) => `c${index}();`).join("");
  if (java) {
    writeFileSync(join(dir, "Main.java"), `import java.util.*;\n${code}\npublic class Main {
static String q(Object v) {
  if (v instanceof String) return "\\"" + v + "\\"";
  if (v instanceof int[]) return Arrays.toString((int[]) v);
  if (v instanceof int[][]) return Arrays.deepToString((int[][]) v);
  if (v instanceof List) { List<String> parts = new ArrayList<>(); for (Object item : (List<?>) v) parts.add(q(item)); return "[" + String.join(",", parts) + "]"; }
  return String.valueOf(v);
}
static void emit(Object v) { System.out.println(q(v)); }
${blocks.join("\n")}
public static void main(String[] args) { ${calls} } }`);
    run("javac", ["Main.java"], dir);
    return run("java", ["-cp", ".", "Main"], dir).trim().split("\n").map(line => JSON.parse(line));
  }
  writeFileSync(join(dir, "s.cpp"), `#include <bits/stdc++.h>\nusing namespace std;\n${code}
void show(int v) { cout << v; }
void show(bool v) { cout << (v ? "true" : "false"); }
void show(const string& v) { cout << '"' << v << '"'; }
template <class T> void show(const vector<T>& v) { cout << '['; for (size_t i = 0; i < v.size(); i++) { if (i) cout << ','; show(v[i]); } cout << ']'; }
template <class T> void emit(const T& v) { show(v); cout << '\\n'; }
${blocks.join("\n")}
int main() { ${calls} }`);
  run("g++", ["-std=c++17", "-w", "s.cpp", "-o", "s"], dir);
  return run(join(dir, "s"), [], dir).trim().split("\n").map(line => JSON.parse(line));
}

let total = 0;
// ONLY=392,167 node scripts/rich-lessons.test.js checks just those lessons.
const only = process.env.ONLY?.split(",").map(Number);
const selected = Object.values(richLessons).filter(lesson => !only || only.includes(lesson.id));
for (const lesson of selected) {
  const cases = [...lesson.examples.map(example => example.args), ...lesson.edgeArgs, ...Array.from({ length: 150 }, () => lesson.random(rand))];
  // Some problems accept the answer in any order, including inside each group.
  const canon = value => Array.isArray(value) ? value.map(canon).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))) : value;
  const norm = results => lesson.anyOrder ? results.map(canon) : results;
  const expected = norm(execute(lesson, lesson.brute.code.javascript, "javascript", cases));
  lesson.examples.forEach((example, index) => assert.deepEqual(expected[index], norm([example.expected])[0], `#${lesson.id} example ${index + 1}`));
  for (const method of ["brute", "optimized"]) {
    cases.forEach((args, index) => assert.deepEqual(norm([lesson[method].trace(...structuredClone(args)).result])[0], expected[index], `#${lesson.id} ${method} animation on ${JSON.stringify(args)}`));
    for (const language of ["javascript", "python", "cpp", "java"]) {
      const dir = mkdtempSync(join(tmpdir(), "lesson-"));
      try {
        assert.deepEqual(norm(execute(lesson, lesson[method].code[language], language, cases, dir)), expected, `#${lesson.id} ${method} ${language}`);
      } finally { rmSync(dir, { recursive: true, force: true }); }
      total += cases.length;
    }
  }
  console.log(`#${lesson.id} passed (${cases.length} inputs)`);
}
console.log(`All good: ${selected.length} lessons, ${total} code runs.`);
