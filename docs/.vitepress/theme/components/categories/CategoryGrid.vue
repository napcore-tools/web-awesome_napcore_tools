<template>
  <div class="category-grid">
    <a
      v-for="category in categories"
      :key="category.slug"
      :href="withBase(`/categories/${category.slug}`)"
      class="category-card"
    >
      <span class="category-badge">{{ category.count }}</span>
      <img v-if="category.logo" :src="withBase(category.logo)" alt="" class="category-logo" />
      <span v-else class="category-icon">{{ category.icon }}</span>
      <h3 class="category-title">{{ category.title }}</h3>
      <p class="category-description">{{ category.description }}</p>
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { data as tools } from '@/core/data-loaders/tools.data';
import { CATEGORIES } from '@/core/metadata/categories';
import { withBase } from 'vitepress';

interface Props {
  sortByCount?: boolean;
  textFilter?: string;
}

const props = withDefaults(defineProps<Props>(), {
  sortByCount: false,
  textFilter: '',
});

// Calculate tool counts per category
const categories = computed(() => {
  const categoriesWithCounts = CATEGORIES.map((cat) => {
    const count = tools.filter((tool) => tool.categories.includes(cat.slug)).length;

    return {
      ...cat,
      count,
    };
  });

  // Sort by count if requested (descending order, with ties preserving original order)
  const result = props.sortByCount ? [...categoriesWithCounts].sort((a, b) => b.count - a.count) : categoriesWithCounts;

  if (props.textFilter) {
    const term = props.textFilter.trim().toLowerCase();
    return result.filter((c) => c.title.toLowerCase().includes(term) || c.description.toLowerCase().includes(term));
  }
  return result;
});
</script>

<style scoped>
/* The icon image stands in for the emoji icon; sized to match .category-icon (3rem).
   alt is empty because the card title right below names the category. */
.category-logo {
  display: block;
  width: 3rem;
  height: 3rem;
  margin: 0 auto 1rem;
}
</style>
