# 第 1 课 Demo：Vue Module Federation 心智模型

本节不要求运行完整项目，只用伪代码理解 Host 和 Remote 的关系。

## Remote 暴露组件

Remote 应用中有一个组件：

```text
remote-user/src/components/UserPanel.vue
```

Remote 的模块联邦配置中暴露它：

```js
exposes: {
  './UserPanel': './src/components/UserPanel.vue'
}
```

## Host 加载组件

Host 应用中通过异步组件加载：

```js
import { defineAsyncComponent } from 'vue'

const RemoteUserPanel = defineAsyncComponent(() => import('remoteUser/UserPanel'))
```

然后在模板中使用：

```vue
<template>
  <main>
    <h1>主应用</h1>
    <RemoteUserPanel />
  </main>
</template>
```

## 运行时过程

```text
1. 用户访问 Host
2. Host 发现需要加载 remoteUser/UserPanel
3. Host 请求 remote-user 的 remoteEntry.js
4. Host 根据 remoteEntry 加载 UserPanel.vue 对应的构建产物
5. Vue 渲染远程组件
```
