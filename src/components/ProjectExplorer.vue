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
const query = ref('');
const filtered = computed(() =>
  props.projects.filter(
    (project) =>
      (selected.value === 'All research' || project.tags.includes(selected.value)) &&
      `${project.id} ${project.title} ${project.summary} ${project.people}`
        .toLocaleLowerCase()
        .includes(query.value.trim().toLocaleLowerCase()),
  ),
);
function reset() {
  selected.value = 'All research';
  query.value = '';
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
      <label class="search-field"
        ><span class="sr-only">Search projects</span
        ><svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="6" />
          <path d="m15 15 6 6" /></svg
        ><input v-model="query" type="search" placeholder="Search projects"
      /></label>
    </div>
    <p class="result-count" role="status">
      {{ filtered.length }} {{ filtered.length === 1 ? 'project' : 'projects' }}
    </p>
    <div v-if="filtered.length" class="project-grid">
      <article v-for="project in filtered" :key="project.id" class="project-card">
        <div class="card-top">
          <span class="project-code">{{ project.id }}</span><span class="tag-label">{{
            project.tags
              .map((tag) => areas.find((area) => area.tag === tag)?.short || tag)
              .join(' · ')
          }}</span>
        </div>
        <h3>
          <a :href="project.url">{{ project.title }}</a>
        </h3>
        <p>{{ project.summary }}</p>
        <div class="card-bottom">
          <span>{{ project.people }}</span><a
            class="icon-link"
            :href="project.url"
            :aria-label="`Read about ${project.id}: ${project.title}`"
            ><svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="M5 12h14m-5-5 5 5-5 5" /></svg
          ></a>
        </div>
      </article>
    </div>
    <div v-else class="empty-state">
      <h3>No matching projects</h3>
      <p>Try a different search or research area.</p>
      <button class="button button-primary" type="button" @click="reset">Clear filters</button>
    </div>
  </div>
</template>
