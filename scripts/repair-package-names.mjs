import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { rmSync } from "node:fs";

const dependencies = {
  auth: ["reactivity"],
  common: ["reactivity"],
  compiler: ["renderer"],
  core: [
    "reactivity", "renderer", "router", "forms", "http", "state", "auth",
    "common", "i18n", "enum", "guards", "animations", "platform-browser",
    "platform-server", "testing", "zoneless", "compiler"
  ],
  forms: ["reactivity"],
  guards: ["auth", "router"],
  i18n: ["reactivity"],
  platformBrowser: [],
  "platform-browser": ["core"],
  "platform-server": ["core"],
  renderer: ["reactivity"],
  router: ["reactivity"],
  state: ["reactivity"],
  testing: ["renderer"],
  zoneless: ["reactivity"]
};

for (const directory of readdirSync("packages", { withFileTypes: true })) {
  if (!directory.isDirectory()) continue;
  const folder = directory.name;
  const file = join("packages", folder, "package.json");
  const packageJson = JSON.parse(readFileSync(file, "utf8"));
  packageJson.name = `alyra-${folder}`;

  const deps = dependencies[folder];
  if (deps) {
    packageJson.dependencies = Object.fromEntries(
      deps.map((dependency) => [`alyra-${dependency}`, "0.1.0"])
    );
  }

  writeFileSync(file, JSON.stringify(packageJson, null, 2) + "\n");
}

const sourceImports = {
  "packages/auth/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/common/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/compiler/src/index.ts": [
    ['"alyra-"', '"alyra-renderer"']
  ],
  "packages/forms/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/guards/src/index.ts": [
    ['"alyra-"', '"alyra-auth"'],
    ['"alyra-"', '"alyra-router"']
  ],
  "packages/i18n/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/reactivity/src/index.ts": [],
  "packages/renderer/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/router/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/state/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ],
  "packages/testing/src/index.ts": [
    ['"alyra-"', '"alyra-renderer"']
  ],
  "packages/zoneless/src/index.ts": [
    ['"alyra-"', '"alyra-reactivity"']
  ]
};

for (const [file, replacements] of Object.entries(sourceImports)) {
  if (!replacements.length) continue;
  let content = readFileSync(file, "utf8");
  for (const [oldText, newText] of replacements) {
    content = content.replaceAll(oldText, newText);
  }
  writeFileSync(file, content);
}

const textReplacements = [
  ["README.md", /alyra-/g, "alyra-core"],
  ["examples/counter/src/main.ts", /from "alyra-"/g, 'from "alyra-core"'],
  ["examples/counter/package.json", /"alyra-"/g, '"alyra-core"'],
  ["packages/cli/src/index.ts", /from "alyra-"/g, 'from "alyra-core"'],
  ["packages/guards/src/index.ts", [
    ['from "alyra-auth"', 'from "alyra-auth"'],
  ]]
];

for (const entry of textReplacements) {
  const [file, oldText, newText] = entry;
  if (!newText) continue;
  let content = readFileSync(file, "utf8");
  content = typeof oldText === "string"
    ? content.replaceAll(oldText, newText)
    : content.replace(oldText, newText);
  writeFileSync(file, content);
}
