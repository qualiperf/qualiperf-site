<script>
    import {researchers_values, projects_values} from '../data.js'

    import Tag from '../Tag.svelte'
</script>

<main>
    <div class="row">
        <h1 class="qualiperf">QualiPerf</h1>

        <div class="col s12">
            {#each projects_values as project (project.id)}
                <a class="modal-trigger" href="#modal{project.id}"><img class="project" src="content/icons/Icon_{project.id}.png" alt="{project.id}"
                title="{project.id} {project.title}"></a>
            {/each}
        </div>
        <h2 class="qualiperf">Quantifying Liver Perfusion-Function Relationship in Complex Resection –
            <b>A Systems Medicine Approach</b>
        </h2>
        <div class="col s12">
        {#each researchers_values as researcher (researcher.id)}
            {#if researcher.image!=null}
                <a class="modal-trigger" href="#modal{researcher.id}">
                    <img src="content/people/{researcher.id}.png" width="50" alt="{researcher.name}"
                         title="{researcher.title} {researcher.name}"/>
                </a>
            {/if}
        {/each}
        </div>

        <div class="col s12">
            <Tag tag="Experiments"/>
            <Tag tag="Modeling"/>
            <Tag tag="Data integration"/>
            <Tag tag="Clinics"/>
        </div>
    </div>
</main>

