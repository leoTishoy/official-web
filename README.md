# Official Web Monorepo

基于 **pnpm workspace** 的 monorepo，包含两个 Next.js 14 应用：

| 应用        | 包名               | 说明                     | 本地端口 |
| ----------- | ------------------ | ------------------------ | -------- |
| **web**     | `@ctlsite/web`     | 公司官网（KOL 营销平台） | 3000     |
| **product** | `@ctlsite/product` | 产品站（业务页面待填充） | 3001     |

共享能力放在 `packages/`（组件、工具、国际化配置等），由各 app 通过 `workspace:*` 引用。

## 技术栈

- **框架**: Next.js 14（App Router，`output: "standalone"`）
- **语言**: TypeScript
- **包管理**: pnpm workspace
- **国际化**: [next-intl](https://next-intl-docs.vercel.app/)（`en` / `zh` / `es`）
- **样式**: CSS Modules + PostCSS（`postcss-pxtorem`，官网）

## 环境要求

- Node.js **≥ 20**
- pnpm（推荐通过 `corepack enable` 启用）
- Docker Desktop（仅容器部署时需要）

## 快速开始

### 安装依赖

在仓库根目录执行：

```bash
corepack enable
pnpm install
```

### 开发

根目录脚本通过 **第二个参数** 指定应用（`pnpm` 传入的 `--` 会被自动忽略）：

```bash
# 官网（默认 web，端口 3000）
pnpm dev
pnpm dev -- web

# 产品站（端口 3001）
pnpm dev -- product

# 同时启动两个应用
pnpm dev -- all
```

访问地址：

- 官网：`http://localhost:3000` → 重定向至 `/en`（亦可用 `/zh`、`/es`）
- 产品站：`http://localhost:3001` → 重定向至 `/en`

### 构建

```bash
# 构建全部 workspace 应用（默认）
pnpm build

# 仅构建某一个
pnpm build -- web
pnpm build -- product
```

### 生产模式启动

需先对目标应用执行 `build`：

```bash
pnpm start -- web      # 官网，端口 3000
pnpm start -- product  # 产品站，端口 3001
```

### 代码检查

```bash
pnpm lint              # 全部（默认）
pnpm lint -- web
pnpm lint -- product
```

### CI

```bash
pnpm ci
```

等价于 `pnpm install --frozen-lockfile` + 全量 `build`。

## 根目录脚本一览

| 命令                               | 说明             | 默认应用                |
| ---------------------------------- | ---------------- | ----------------------- |
| `pnpm dev -- <app>`                | 开发服务器       | `web`                   |
| `pnpm build [-- <app>]`            | 生产构建         | `all`                   |
| `pnpm start -- <app>`              | 生产启动         | `web`                   |
| `pnpm lint [-- <app>]`             | ESLint           | `all`                   |
| `pnpm docker:build -- <app> [tag]` | 构建 Docker 镜像 | 必填 `web` 或 `product` |

`<app>` 取值：`web` | `product` | `all`（`dev` / `build` / `lint` 支持 `all`；`start` / `docker:build` 仅支持单个应用）。

实现见 [`scripts/workspace.cjs`](scripts/workspace.cjs)。

## 项目结构

```
official-web/
├── apps/
│   ├── web/                    # 公司官网
│   │   ├── app/
│   │   │   ├── [locale]/       # 国际化页面
│   │   │   └── api/contact/    # 联系我们接口
│   │   ├── components/
│   │   ├── i18n/               # routing / navigation / request
│   │   ├── locales/            # 文案 JSON（en / zh / es）
│   │   └── middleware.ts
│   └── product/                # 产品站（结构同上，页面待扩展）
├── packages/
│   ├── i18n/                   # @ctlsite/i18n — 全站语言列表与 UI 元数据
│   ├── shared/                 # @ctlsite/shared — 公共组件与工具
│   └── ui/                     # @ctlsite/ui — 设计系统占位（待实现）
├── scripts/
│   ├── workspace.cjs           # dev / build / start / lint / docker 统一入口
│   └── build-all.sh            # install + 全量 build（可供 CI 调用）
├── Dockerfile                  # 多阶段构建，通过 build-arg 选择应用
├── docker-compose.yml          # web + product 两个服务
├── pnpm-workspace.yaml
└── package.json
```

### 国际化说明

- **语言配置单一来源**：[`packages/i18n`](packages/i18n)（`locales`、`defaultLocale`、`localeUi`）。
- **各 app** 在 `i18n/config.ts` 中 re-export，并实现 `routing.ts`、`navigation.ts`、`request.ts`。
- **文案文件**：`apps/<app>/locales/{en,zh,es}.json`。
- **类型**：`apps/<app>/types/intl-messages.d.ts`（基于 `en.json` 推导 `IntlMessages`）。
- 新增语言时：先改 `@ctlsite/i18n`，再在各 app 的 `middleware.ts` 中同步静态 matcher（Next 要求为字面量，例如 `/(en|zh|es)/:path*`）。

### 在 app 中使用共享包

```json
// apps/<app>/package.json
"dependencies": {
  "@ctlsite/shared": "workspace:*",
  "@ctlsite/i18n": "workspace:*"
}
```

```js
// apps/<app>/next.config.mjs
transpilePackages: ["@ctlsite/shared", "@ctlsite/i18n"],
```

## Docker 部署

### Compose 一键启动（两个服务）

```bash
docker compose up --build
```

| 服务    | 容器端口 | 宿主机端口 |
| ------- | -------- | ---------- |
| web     | 3000     | 3000       |
| product | 3000     | 3001       |

- 官网：`http://localhost:3000`
- 产品站：`http://localhost:3001`

### 单独构建镜像

```bash
pnpm docker:build -- web
pnpm docker:build -- product

# 自定义标签
pnpm docker:build -- web my-registry/ctlsite-web:v1
```

底层等价于：

```bash
docker build \
  --build-arg APP_PKG=@ctlsite/web \
  --build-arg APP_DIR=web \
  -t kolsite-web:latest \
  .
```

## 环境变量（官网「联系我们」）

仅 **web** 应用的 `/api/contact` 需要配置（写入飞书多维表格 + Webhook 通知）。在根目录创建 `.env`，`docker-compose` 中 `web` 服务已挂载 `env_file: .env`。

| 变量                   | 说明                         |
| ---------------------- | ---------------------------- |
| `LARK_APP_ID`          | 飞书应用 App ID              |
| `LARK_APP_SECRET`      | 飞书应用 App Secret          |
| `LARK_APP_TOKEN`       | 多维表格 app_token           |
| `LARK_APP_TABLE_TOKEN` | 数据表 table_id              |
| `LARK_WEBHOOK_URL`     | 群机器人 Webhook（消息通知） |

未配置时，开发环境仍可正常浏览页面；提交表单会在接口层报错。

## 常见问题

**Q: `pnpm dev` 报错找不到 `app` 目录？**  
A: 请在**仓库根目录**执行命令，不要进入旧的单应用路径；页面代码在 `apps/web` 或 `apps/product`。

**Q: monorepo 下 React 相关运行时错误？**  
A: 根目录 `.npmrc` 已启用 `shamefully-hoist=true`，避免 pnpm 多实例 React。变更依赖后建议 `pnpm install` 再启动。

**Q: 如何新增第三个 app？**  
A: 在 `apps/` 下新建包 → 加入 `pnpm-workspace.yaml` → 在 `scripts/workspace.cjs` 的 `APPS` 中注册 → 按需更新 `Dockerfile` / `docker-compose.yml`。

## License

MIT
