<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Publication } from '../lib/content';
const props = defineProps<{ publications: Publication[] }>();
const year = ref('');
const years = [...new Set(props.publications.map((publication) => publication.year))]
  .filter((value) => value > 0)
  .sort((a, b) => b - a);
const filtered = computed(() =>
  props.publications.filter(
    (publication) => !year.value || publication.year === Number(year.value),
  ),
);
function reset() {
  year.value = '';
}
</script>

<template>
  <div class="explorer">
    <div class="explorer-toolbar publication-toolbar">
      <label class="year-select"
        >Year
        <select v-model="year">
          <option value="">All years</option>
          <option v-for="value in years" :key="value" :value="value">{{ value }}</option>
        </select></label
      >
    </div>
    <p class="result-count" role="status">
      {{ filtered.length }} {{ filtered.length === 1 ? 'publication' : 'publications' }}
    </p>
    <ol v-if="filtered.length" class="publication-list">
      <li v-for="publication in filtered" :key="publication.id">
        <div class="publication-year">{{ publication.yearLabel }}</div>
        <div>
          <h3>
            <a v-if="publication.url" :href="publication.url">{{ publication.title }}</a><template
              v-else
              >{{ publication.title }}</template
            >
          </h3>
          <p class="publication-authors">{{ publication.authors }}</p>
          <p class="publication-journal">
            {{ publication.journal
            }}<template v-if="publication.doi">
              · <a :href="publication.url">DOI: {{ publication.doi }}</a></template
            >
          </p>
        </div>
      </li>
    </ol>
    <div v-else class="empty-state">
      <h3>No matching publications</h3>
      <p>Try a different year.</p>
      <button class="button button-primary" type="button" @click="reset">Clear filters</button>
    </div>
  </div>
</template>
