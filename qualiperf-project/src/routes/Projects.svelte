<script>
    import {projects_values} from '../data.js'
    import Project from '../Project.svelte'
</script>

<main>
    <div class="row">
        <h1 class="qualiperf">Projects</h1>
        {#each projects_values as project (project.id)}
            <div class="col s12 m6 l4">
                <Project {project}/>
            </div>
        {/each}
    </div>
</main>