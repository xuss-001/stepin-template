<template>
  <div v-if="!pageLoading">
    <div>404 Not Found</div>
    <div>path: {{ $route.path }}</div>
  </div>
  <div v-else class="loading flex items-center justify-center">
    <ReadingLoader />
  </div>
</template>
<script lang="ts" setup>
  import ReadingLoader from '@/components/loaders/ReadingLoader.vue';
  import { configPage } from 'stepin/es/tabs-view';
  import { useRoute, useRouter } from 'vue-router';
  import { useLoadingStore, storeToRefs } from '@/store';
  import { watch } from 'vue';

  const route = useRoute();
  const router = useRouter();

  const { pageLoading } = storeToRefs(useLoadingStore());

  if (pageLoading.value) {
    watch(pageLoading, (loading) => {
      if (!loading) {
        router.push(route.fullPath);
      }
    });
    configPage(route, { title: 'loading' });
    configPage(route, { title: undefined });
  }
</script>
<style scoped>
  .loading {
    min-height: calc(100vh - theme(height.header) - 182px);
  }
</style>
