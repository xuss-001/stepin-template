<template>
  <div>
    <div>403 Forbidden (no permission)</div>
    <div>path: {{ path }}</div>
    <div>
      need permission: <a-tag color="blue">{{ permission }}</a-tag>
    </div>
    <a-button @click="updatePermission">更新权限</a-button>
  </div>
</template>
<script lang="ts" setup>
  import { useAuthStore } from '@/plugins';

  defineProps({
    permission: String,
    path: String,
  });

  const authStore = useAuthStore();
  function updatePermission() {
    authStore.setAuthorities(['edit1']);
  }
</script>
