<script>
    import {projects_values} from '../data.js'
    import Project from '../Project.svelte'
</script>

<main>
    <div class="row">
        <div class="col s12 m12 l12">
            {#each projects_values as project (project.id)}
                <a class="modal-trigger" href="#modal{project.id}"><img class="project" src="content/icons/Icon_{project.id}.png" alt="{project.id}"
                                                                        title="{project.id} {project.title}"></a>
            {/each}
        </div>


        <h1 class="qualiperf">Projects</h1>
        {#each projects_values as project (project.id)}
            <div class="col s12 m6 l4">
                <Project {project}/>
            </div>
        {/each}
    </div>
</main>

<style>

</style>