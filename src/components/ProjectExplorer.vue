<script setup lang="ts">
import { computed, ref } from 'vue';
interface Card {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  people: string;
  url: string;
}
const props = defineProps<{ projects: Card[]; areas: { tag: string; short: string }[] }>();
const selected = ref('All research');
const filtered = computed(() =>
  props.projects.filter(
    (project) => selected.value === 'All research' || project.tags.includes(selected.value),
  ),
);
function reset() {
  selected.value = 'All research';
}
</script>

<template>
  <div class="explorer">
    <div class="explorer-toolbar">
      <div class="filter-buttons" role="group" aria-label="Filter projects by research area">
        <button
          type="button"
          :aria-pressed="selected === 'All research'"
          @click="selected = 'All research'"
        >
          All research
        </button>
        <button
          v-for="area in areas"
          :key="area.tag"
          type="button"
          :aria-pressed="selected === area.tag"
          @click="selected = area.tag"
        >
          {{ area.short }}
        </button>
      </div>
    </div>
    <p class="result-count" role="status">
      {{ filtered.length }} {{ filtered.length === 1 ? 'project' : 'projects' }}
    </p>
    <div v-if="filtered.length" class="project-grid">
      <a
        v-for="project in filtered"
        :key="project.id"
        class="project-card"
        :href="project.url"
        :aria-label="`${project.id}: ${project.title}`"
      >
        <div class="card-top">
          <span class="project-code">{{ project.id }}</span><span class="tag-label">{{
            project.tags
              .map((tag) => areas.find((area) => area.tag === tag)?.short || tag)
              .join(' · ')
          }}</span>
        </div>
        <h3>{{ project.title }}</h3>
        <p>{{ project.summary }}</p>
        <div class="card-bottom">{{ project.people }}</div>
      </a>
    </div>
    <div v-else class="empty-state">
      <h3>No matching projects</h3>
      <p>Try a different research area.</p>
      <button class="button button-primary" type="button" @click="reset">Clear filters</button>
    </div>
  </div>
</template>
