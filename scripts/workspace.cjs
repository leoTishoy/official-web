#!/usr/bin/env node
/**
 * Monorepo 统一入口（通过参数指定应用，避免为每个 app 写重复脚本）。
 *
 * 用法：
 *   pnpm dev -- web | product | all
 *   pnpm build [-- web | product | all]     省略时默认 all
 *   pnpm start -- web | product
 *   pnpm lint [-- web | product | all]      省略时默认 all
 *   pnpm docker:build -- web | product [镜像标签]
 *
 * `pnpm` 会把分隔符 `--` 原样传入，本脚本会忽略其中的 `--`。
 */
const { spawnSync } = require("child_process");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

const APPS = {
  web: "@ctlsite/web",
  product: "@ctlsite/product",
};

function usage(msg) {
  if (msg) console.error(msg);
  console.error(`
用法:
  pnpm dev -- <web|product|all>
  pnpm build [-- <web|product|all>]   默认 all
  pnpm start -- <web|product>         默认 web
  pnpm lint [-- <web|product|all>]    默认 all
  pnpm docker:build -- <web|product> [tag]

示例:
  pnpm dev -- product
  pnpm build
  pnpm build -- web
  pnpm docker:build -- web ctlsite-web:v1
`);
  process.exit(1);
}

function normalizeArgs(argv) {
  return argv.slice(2).filter((a) => a !== "--");
}

function resolveApp(raw, { allowAll, command, defaultApp }) {
  if (raw === undefined || raw === "") {
    if (defaultApp != null && defaultApp !== "") return defaultApp;
    usage(`命令 "${command}" 需要指定应用（web 或 product）`);
  }
  const app = String(raw || "").toLowerCase();
  if (app === "all") {
    if (!allowAll) usage(`命令 "${command}" 不支持 all`);
    return "all";
  }
  if (!APPS[app]) usage(raw ? `未知应用: ${raw}` : `命令 "${command}" 需要指定应用`);
  return app;
}

function pnpmFilter(filter, args) {
  const r = spawnSync("pnpm", ["--filter", filter, ...args], {
    cwd: ROOT,
    stdio: "inherit",
    shell: true,
  });
  process.exit(r.status ?? 1);
}

function pnpmRecursive(script) {
  const r = spawnSync("pnpm", ["-r", "run", script], {
    cwd: ROOT,
    stdio: "inherit",
    shell: true,
  });
  process.exit(r.status ?? 1);
}

function devAll() {
  const r = spawnSync(
    "sh",
    [
      "-c",
      "pnpm --filter @ctlsite/web dev & pnpm --filter @ctlsite/product dev & wait",
    ],
    { cwd: ROOT, stdio: "inherit" },
  );
  process.exit(r.status ?? 1);
}

function dockerBuild(app, tag) {
  const map = {
    web: { pkg: "@ctlsite/web", dir: "web" },
    product: { pkg: "@ctlsite/product", dir: "product" },
  };
  const { pkg, dir } = map[app];
  const imageTag = tag && tag.length > 0 ? tag : `ctlsite-${app}:latest`;
  const r = spawnSync(
    "docker",
    [
      "build",
      "--build-arg",
      `APP_PKG=${pkg}`,
      "--build-arg",
      `APP_DIR=${dir}`,
      "-t",
      imageTag,
      "-f",
      "Dockerfile",
      ".",
    ],
    { cwd: ROOT, stdio: "inherit" },
  );
  if (r.status === 0) console.log(`镜像已构建: ${imageTag}`);
  process.exit(r.status ?? 1);
}

const args = normalizeArgs(process.argv);
const command = args[0];
const appArg = args[1];
const rest = args.slice(2);

if (!command) usage("缺少命令");

switch (command) {
  case "dev": {
    const app = resolveApp(appArg, {
      allowAll: true,
      command,
      defaultApp: "web",
    });
    if (app === "all") devAll();
    pnpmFilter(APPS[app], ["dev"]);
    break;
  }
  case "build": {
    const app = resolveApp(appArg, {
      allowAll: true,
      command,
      defaultApp: "all",
    });
    if (app === "all") pnpmRecursive("build");
    pnpmFilter(APPS[app], ["build"]);
    break;
  }
  case "start": {
    const app = resolveApp(appArg, {
      allowAll: false,
      command,
      defaultApp: "web",
    });
    pnpmFilter(APPS[app], ["start"]);
    break;
  }
  case "lint": {
    const app = resolveApp(appArg, {
      allowAll: true,
      command,
      defaultApp: "all",
    });
    if (app === "all") pnpmRecursive("lint");
    pnpmFilter(APPS[app], ["lint"]);
    break;
  }
  case "docker": {
    const app = resolveApp(appArg, {
      allowAll: false,
      command,
      defaultApp: null,
    });
    const tag = rest[0];
    dockerBuild(app, tag);
    break;
  }
  default:
    usage(`未知命令: ${command}`);
}
