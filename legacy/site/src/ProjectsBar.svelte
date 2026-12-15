<script>
    import {Link} from "svelte-routing";
    import {researchers_values, projects_values} from './data.js'
</script>

<div class="col s12">
    {#each projects_values as project (project.id)}
        <Link to="projects/{project.id}">
            <img class="project" src="/content/icons/Icon_{project.id}.png"
                 alt="{project.id}" title="{project.id} {project.title}"/>
        </Link>
    {/each}
</div>