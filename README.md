## 熊一只三岁生日贺卡页面

这是一个为熊一只三岁生日制作的线上贺卡 / 展示页项目，访问地址为：

- **在线预览**：[`https://ai-coding-test.vercel.app/`](https://ai-coding-test.vercel.app/)

页面通过柔和的渐变背景和卡片式布局，展示了生日主视觉、生日祝福文案、成长小记和照片相册，适合用于分享给亲友或长期留存作为成长纪念。

## 技术栈

- **框架**：Next.js 16（App Router）
- **语言**：TypeScript + React 19
- **样式**：Tailwind CSS 4
- **部署**：Vercel

主要页面入口为：

- `app/page.tsx`：三岁生日主页面（主视觉、祝福文案、成长瞬间、小相册等）

图片资源位于：

- `public/images/`：熊一只的生日照片等静态资源

## 本地运行

确保本地已安装 **Node.js 18+**。

```bash
# 安装依赖（任选其一）
npm install
# 或
pnpm install

# 启动开发环境
npm run dev
```

启动后，在浏览器访问 `http://localhost:3000` 即可预览本地效果。

## 目录结构简述

```text
app/
  page.tsx          # 首页（熊一只三岁生日页）
components/         # UI 组件与业务组件
public/images/      # 生日相关图片
styles/             # 全局样式等
```

## 如何自定义内容

- **修改文案**：直接在 `app/page.tsx` 中修改对应中文文案（祝福语、标题、小卡片说明等）。
- **替换照片**：将新的图片放入 `public/images/`，并在 `app/page.tsx` 中更新 `Image` 组件的 `src` 路径和 `alt` 文案。

你也可以参考当前页面结构，为熊一只接下来每一岁继续制作新的生日页面，形成一个连续的成长相册站点。

