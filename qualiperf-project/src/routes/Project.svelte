<script>
    export let id;

    import { projects, researchers, publications } from '../data.js';
    import Fa from 'svelte-fa';
    import {faExternalLinkAlt} from '@fortawesome/free-solid-svg-icons';

    import Tag from '../Tag.svelte';
    import ProjectsBar from '../ProjectsBar.svelte';

    $: project = projects[id];
</script>

<main>
    <div class="row">
        <ProjectsBar />
        <h1 class="qualiperf">{id}</h1>
        {project}
    </div>
</main>

