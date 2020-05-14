<script>
    export let project = {
        id: '',
        title: '',
        summary: '',
        tags: [],
        people:[],
    }

    import {Link} from "svelte-routing";

    import ProjectDetail from './ProjectDetail.svelte'
    import Tag from './Tag.svelte'
</script>


<div class="card card-project">

    <div class="card-image">
        <span class="btn-floating halfway-fab waves-effect waves-light color-orange modal-trigger">
            <Link to="projects/{project.id}">
                <i class="material-icons" title="More information">add</i>
            </Link>
        </span>

        <Link to="projects/{project.id}">
           <img src="content/icons/Icon_{project.id}.png" alt="{project.id}">
        </Link>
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

    .card-project {
        min-height: 680px;
    }
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>
