<script setup>
import { defineAsyncComponent } from 'vue'

const RemoteUserCard = defineAsyncComponent(() => import('remoteUser/UserCard'))
</script>

<template>
  <main style="font-family: sans-serif; padding: 24px;">
    <h1>Host App</h1>
    <p>下面的卡片来自 remote-user 应用。</p>
    <RemoteUserCard />
  </main>
</template>
