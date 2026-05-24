<script setup>
import { defineAsyncComponent } from 'vue'

const UserSelector = defineAsyncComponent(() => import('remoteUser/UserSelector'))

function handleSelect(user) {
  console.log('选中用户', user)
}
</script>

<template>
  <UserSelector @select="handleSelect" />
</template>
