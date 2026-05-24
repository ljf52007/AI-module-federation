# 第 3 课 Demo 使用说明

本目录包含一个最小 Vue Module Federation 示例。

## 运行 remote-user

```bash
cd remote-user
npm install
npm run build
npm run preview
```

Remote 端口：`5001`

## 运行 host-app

```bash
cd host-app
npm install
npm run dev
```

Host 端口：`5000`

## 访问

打开：

```text
http://localhost:5000
```

你应该能看到 Host 页面中渲染了 Remote 的 `UserCard` 组件。
