<script>
    export let project = {
        id: '',
        title: '',
        summary: '',
        tags: [],
        people: [],
    }
    import {Link} from "svelte-routing";
    import { projects, researchers } from './data.js'
    import Tag from './Tag.svelte'
</script>

<span class="card-title"><b>{project.id}</b> {project.title}</span>
<br />
<img src="/content/icons/Icon_{project.id}.png" alt="{project.id}" width="300"><br />
{#each project.tags as tag}
    <Tag {tag}/>
{/each}
<br />
<span class="card-title">Summary</span>
<p>{project.summary}</p>

<span class="card-title">Researchers</span>
{#each project.people as pid}
    <div class="row">
        <div class="col s4 m4 l4">
            <img src="/content/people/{pid}.png" width="100" alt="{pid}">
            <a class="btn-floating btn-small color-orange modal-trigger"
               title="More information" href="#modal{pid}"><i class="material-icons">add</i></a>

        </div>
        <div class="col s8 m8 l8">
            <i>{researchers[pid].title}</i> {researchers[pid].name}<br />
            {researchers[pid].institute}<br />
            {#each researchers[pid].tags as tag}
                <Tag {tag}/>
            {/each}
        </div>
    </div>
{/each}

<style>
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>


