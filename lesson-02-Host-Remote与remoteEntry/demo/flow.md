# Host / Remote / remoteEntry 流程图

```text
remote-user 构建
  ↓
生成 remoteEntry.js
  ↓
部署到 http://localhost:5001/assets/remoteEntry.js

host-app 运行
  ↓
import('remoteUser/UserCard')
  ↓
请求 remoteEntry.js
  ↓
加载 UserCard 对应 chunk
  ↓
渲染 Vue 组件
```

## Remote 暴露配置

```js
federation({
  name: 'remoteUser',
  filename: 'remoteEntry.js',
  exposes: {
    './UserCard': './src/components/UserCard.vue'
  },
  shared: ['vue']
})
```

## Host 消费配置

```js
federation({
  name: 'hostApp',
  remotes: {
    remoteUser: 'http://localhost:5001/assets/remoteEntry.js'
  },
  shared: ['vue']
})
```
