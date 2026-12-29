/**
 * Enforces ai/rules/components.md.
 *
 * Every Sd*.tsx component in src/components/ (including the sd-icon helper)
 * MUST extend SdComponentProps (with the TClassname generic), avoid wildcard
 * index signatures and a `data` prop, declare only standard DOM attributes
 * beyond the contract (everything else belongs in the config model), and be
 * registered in src/components/index.ts under the right category.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const componentsDir = join(root, "src", "components");
const basePath = join(root, "src", "models", "sd-component-props.ts");
const indexPath = join(componentsDir, "index.ts");
const reactTypesPath = join(
  root,
  "node_modules",
  "@types",
  "react",
  "index.d.ts"
);

const stripComments = (source) =>
  source
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(
      /(^|[^:])\/\/[^\n]*/g,
      (m, p1) => p1 + " ".repeat(Math.max(0, m.length - p1.length))
    );

const interfacesIn = (source) => {
  const found = [];
  const re = /\binterface\s+([A-Za-z_$][\w$]*)\b([^{]*)\{/g;
  for (let m = re.exec(source); m !== null; m = re.exec(source)) {
    let depth = 0;
    for (let i = m.index + m[0].length - 1; i < source.length; i++) {
      if (source[i] === "{") depth++;
      else if (source[i] === "}" && --depth === 0) {
        found.push({
          name: m[1],
          heritage: m[2],
          body: source.slice(m.index + m[0].length, i),
          line: source.slice(0, m.index).split("\n").length
        });
        break;
      }
    }
  }
  return found;
};

const propsInterfaceOf = (all) =>
  all.find((i) =>
    /\bextends\s+[\w<>,\s.]*SdComponentProps\b/.test(i.heritage)
  ) ?? all.find((i) => i.name.endsWith("Props"));

const componentFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return componentFiles(full);
    return /^Sd.*\.tsx$/.test(entry.name) && !entry.name.endsWith(".stories.tsx")
      ? [full]
      : [];
  });

const reactInterfaces = interfacesIn(readFileSync(reactTypesPath, "utf8"));
const domAttributes = new Set();
for (const name of ["HTMLAttributes", "AriaAttributes", "DOMAttributes"]) {
  const iface = reactInterfaces.find((i) => i.name === name);
  if (!iface) {
    console.error(`Cannot find React interface ${name} in @types/react`);
    process.exit(1);
  }
  for (const m of iface.body.matchAll(/^\s*([A-Za-z][\w]*)\??\s*:/gm)) {
    domAttributes.add(m[1]);
  }
}

const violations = [];
const fail = (file, line, message) => violations.push({ file, line, message });

const wildcardRe = /\[key:\s*string\]\s*:\s*(unknown|any)\s*;/;

const checkNoWildcard = (rel, line, body, label) => {
  if (wildcardRe.test(body)) {
    fail(rel, line, `${label} must not declare a [key: string] wildcard`);
  }
  if (/(^|[\s;])data\s*\?\s*:/.test(body)) {
    fail(rel, line, `${label} declares \`data\`; the data prop is named \`value\``);
  }
};

const checkOnlyDomAttributes = (rel, line, body, label) => {
  for (const m of body.matchAll(/(?:^|[\s;])([A-Za-z][\w-]*)\??\s*:/g)) {
    const member = m[1];
    if (
      domAttributes.has(member) ||
      member.startsWith("aria-") ||
      member.startsWith("data-")
    ) {
      continue;
    }
    fail(
      rel,
      line,
      `${label} declares \`${member}\`, which is not an SdComponentProps or DOM attribute; move it into the config model`
    );
  }
};

const base = stripComments(readFileSync(basePath, "utf8"));
const baseInterface = interfacesIn(base).find(
  (i) => i.name === "SdComponentProps"
);
if (!baseInterface) {
  fail("src/models/sd-component-props.ts", 0, "SdComponentProps not found");
} else {
  for (const prop of [
    "value",
    "config",
    "onChange",
    "eventIn",
    "children",
    "className"
  ]) {
    if (!new RegExp(`\\b${prop}\\s*\\?\\s*:`).test(baseInterface.body)) {
      fail(
        "src/models/sd-component-props.ts",
        baseInterface.line,
        `base is missing \`${prop}\``
      );
    }
  }
  if (!/TClassname\s+extends\s+string\s*=\s*string/.test(baseInterface.heritage)) {
    fail(
      "src/models/sd-component-props.ts",
      baseInterface.line,
      "base must declare `TClassname extends string = string`"
    );
  }
  if (!/className\s*\?\s*:\s*TClassname\b/.test(baseInterface.body)) {
    fail(
      "src/models/sd-component-props.ts",
      baseInterface.line,
      "base `className` must be typed with `TClassname`"
    );
  }
  checkNoWildcard(
    "src/models/sd-component-props.ts",
    baseInterface.line,
    baseInterface.body,
    "base"
  );
}

const indexSource = stripComments(readFileSync(indexPath, "utf8"));
const controlsRegistry = /export const controlsComponents[^=]*=\s*\{([\s\S]*?)\}/.exec(
  indexSource
)?.[1] ?? "";
const containerRegistry =
  /export const containerComponents[^=]*=\s*\{([\s\S]*?)\}/.exec(indexSource)?.[1] ??
  "";

const files = [...componentFiles(componentsDir), join(componentsDir, "sd-icon.tsx")].sort();
const checked = [];

for (const file of files) {
  const rel = relative(root, file);
  const isHelper = rel === "src/components/sd-icon.tsx";
  const kind = rel.includes("/controls/") ? "controls" : "container";
  const source = stripComments(readFileSync(file, "utf8"));
  const props = propsInterfaceOf(interfacesIn(source));

  if (!props) {
    fail(rel, 0, "no props interface found");
    continue;
  }
  if (!/\bextends\s+[\w<>,\s.]*SdComponentProps\b/.test(props.heritage)) {
    fail(
      rel,
      props.line,
      `${props.name} must extend SdComponentProps`
    );
  }
  checkNoWildcard(rel, props.line, props.body, props.name);
  checkOnlyDomAttributes(rel, props.line, props.body, props.name);
  if (!isHelper) {
    const name = props.name.replace(/Props$/, "");
    const registrySource = kind === "controls" ? controlsRegistry : containerRegistry;
    if (!new RegExp(`\\b${name}\\b`).test(registrySource)) {
      fail(rel, props.line, `${name} is not registered under ${kind}Components`);
    }
  }
  checked.push(`  v ${rel} -> ${props.name} (${isHelper ? "helper" : kind})`);
}

console.log(
  `Component props contract (ai/rules/components.md)\n\n${checked.join("\n")}\n`
);

if (violations.length === 0) {
  console.log(`OK - ${checked.length} components conform.`);
  process.exit(0);
}

for (const v of violations) console.error(`FAIL ${v.file}:${v.line} ${v.message}`);
console.error(`\n${violations.length} violation(s). See ai/rules/components.md.`);
process.exit(1);
