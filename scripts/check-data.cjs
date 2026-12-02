const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const ts = require("typescript");

const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "je-labs-data-"));
try {
  for (const name of ["data", "data-check"]) {
    const source = fs.readFileSync(path.join(__dirname, "../lib", `${name}.ts`), "utf8");
    const compiled = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText.replace('require("./data")', 'require("./data.cjs")');
    fs.writeFileSync(path.join(temporary, `${name}.cjs`), compiled);
  }
  const summary = require(path.join(temporary, "data-check.cjs")).checkData();
  console.log("JE Labs fixture checks passed:", summary);
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
