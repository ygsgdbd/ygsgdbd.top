# ygsgdbd.top

YGSGDBD 的个人软件官网，展示独立开发的 macOS 工具、Web 软件和浏览器扩展。

## 本地开发

```bash
pnpm install
pnpm dev
```

默认访问地址为 `http://localhost:3000`。

## 检查与构建

```bash
pnpm typecheck
pnpm check
pnpm test
pnpm build
```

## Cloudflare Workers

项目使用 TanStack Start、Cloudflare Vite plugin 和 Wrangler。

```bash
pnpm exec wrangler login
pnpm deploy
```

Worker 名称为 `ygsgdbd-top`。生产域名绑定前需要先确认 `ygsgdbd.top` 现有 DNS 与源站配置。
