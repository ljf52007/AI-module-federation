# 常见问题排查表

## 1. Cannot find module 'remoteUser/UserCard'

可能原因：

- TypeScript 缺少声明文件
- Host remotes 配置名称与 import 名称不一致
- Remote exposes 路径写错

## 2. Failed to fetch dynamically imported module

可能原因：

- remoteEntry 地址不可访问
- Remote 没有启动
- 资源路径错误
- CORS 问题

## 3. 页面样式错乱

可能原因：

- 全局样式污染
- 第三方组件库样式冲突
- scoped CSS 缺失

## 4. Remote 更新后 Host 报错

可能原因：

- 删除了原有暴露模块
- 修改了 props 或 emits 契约
- shared 依赖版本不兼容
- remoteEntry 缓存与 chunk 缓存不匹配
