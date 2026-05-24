# Vue Module Federation 上线检查清单

## 构建与部署

- [ ] Remote 已独立构建成功
- [ ] Host 已独立构建成功
- [ ] remoteEntry 地址可访问
- [ ] 静态资源路径正确

## 缓存

- [ ] remoteEntry.js 使用 no-cache 或短缓存
- [ ] chunk 使用 hash 文件名和长缓存

## 兼容性

- [ ] exposes 路径未破坏
- [ ] props 契约兼容
- [ ] emits 契约兼容
- [ ] shared 依赖版本兼容

## 稳定性

- [ ] Remote 加载失败有降级 UI
- [ ] 异步组件有 loading 状态
- [ ] 错误会上报监控

## 样式与类型

- [ ] 样式隔离策略明确
- [ ] TypeScript 声明文件完整
