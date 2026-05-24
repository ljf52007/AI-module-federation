# shared 配置示例

## 最小共享

```js
shared: ['vue']
```

## Vue 生态共享

```js
shared: ['vue', 'vue-router', 'pinia']
```

## 建议策略

```text
vue：通常共享
vue-router：路由级拆分时谨慎共享
pinia：需要跨应用状态时再共享
业务依赖：默认不共享，除非边界稳定
```
