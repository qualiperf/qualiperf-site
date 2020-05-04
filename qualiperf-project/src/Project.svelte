<script>
    export let project = {
        id: '',
        title: '',
        summary: '',
        tags: [],
        people:[],
    }

    import ProjectDetail from './ProjectDetail.svelte'
    import Tag from './Tag.svelte'
</script>


<div class="card card-h">

    <div class="card-image">
        <a class="btn-floating halfway-fab waves-effect waves-light color-orange modal-trigger"
           title="More information" href="#modal{project.id}">
            <i class="material-icons">add</i></a>
        <img src="content/icons/Icon_{project.id}.png" alt="{project.id}">
    </div>

    <!-- Modal Structure -->
    <div id="modal{project.id}" class="modal">
        <div class="modal-content">
            <ProjectDetail {project}/>
        </div>
    </div>

    <div class="card-content">
        {#each project.tags as tag}
            <Tag {tag}/>
        {/each}
        <span class="card-title"><b>{project.id}</b> {project.title}</span>
        <p>{project.summary.substring(0, 300) + "..."}</p>
    </div>
</div>

<style>
    img {
        object-fit: cover;
        width:320px;
        height:180px;
    }
    .card-h {
        height: 700px;
    }
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>
