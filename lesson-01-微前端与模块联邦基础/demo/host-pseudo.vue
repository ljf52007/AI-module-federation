<script setup>
import { defineAsyncComponent } from 'vue'

const RemoteUserPanel = defineAsyncComponent(() => import('remoteUser/UserPanel'))
</script>

<template>
  <main class="host-app">
    <h1>Host App</h1>
    <p>这里是主应用，它在运行时加载 Remote 暴露的 Vue 组件。</p>
    <RemoteUserPanel />
  </main>
</template>
