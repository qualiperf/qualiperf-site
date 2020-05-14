<script>
    export let researcher = {
        id: '',
        title: '',
        name: '',
        institute: '',
        image: null,
        websites: [],
        projects: [],
        tags: [],
    }

    import {Link} from "svelte-routing";

    import Tag from './Tag.svelte'
</script>

<div class="card card-researcher">
    <div class="card-content">
        <span class="card-title"><i>{researcher.title}</i> {researcher.name}</span>

        <div class="card-image">
            <span class="btn-floating halfway-fab waves-effect waves-light color-orange modal-trigger">
                <Link to="researcher/{researcher.id}">
                    <i class="material-icons" title="More information">add</i>
                </Link>
            </span>

            <Link to="researchers/{researcher.id}">
                <img src="content/people/{researcher.id}.png" width="100" alt="{researcher.name}"/>
            </Link>
        </div>
        <br />
        {#each researcher.tags as tag}
            <Tag {tag}/>
            <br/>
        {/each}<br/>
        {researcher.institute}<br />

        {#each researcher.projects as pid}
            <div class="chip">
                <a class="modal-trigger" href="#modal{pid}">{pid}</a>
            </div>
        {/each}
    </div>
</div>

<style>
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
    .card-researcher {
        min-height: 650px;
    }
</style>
