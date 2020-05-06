<script>
    export let person = {
        id: 'Koenig',
        title: 'Dr. rer. nat.',
        name: 'Matthias König',
        institute: 'Humboldt-University Berlin, Institute for Theoretical Biology, Institute for Biology, Systems Medicine of the Liver Lab',
        image: null,
        websites: ['https://livermetabolism.com/cv/', 'https://github.com/matthiaskoenig/'],
        projects: ['Qualiperf', 'P3'],
        tags: ['Modeling', 'Data integration'],
        publications: []
    }

    import { projects, researchers, publications } from './data.js'
    import Fa from 'svelte-fa'
    import {faExternalLinkAlt} from '@fortawesome/free-solid-svg-icons'

    import Tag from './Tag.svelte'
    import Publication from './Publication.svelte'
</script>
<style>
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>

<span class="card-title"><i>{person.title}</i><br /> <b>{person.name}</b></span>
<img src="content/people/{person.id}.png" width="200" alt="{person.name}"/>

{#each person.tags as tag}
    <Tag {tag}/>
{/each}
<br/>
<p>{person.institute}</p>
<p>
    <!-- FIXME: add orcid -->
    {#each person.websites as website}
        <a href="{website}"><Fa icon={faExternalLinkAlt}/></a>
        <a href="{website}">{website}</a><br />
    {/each}
</p>
<br />
<span class="card-title">Projects</span>


{#each person.projects as pid}
    <div class="row">
        <div class="col s6 m6 l6">
            <p class="left-align">
                <b>{pid}</b> {projects[pid].title}
            </p>
        </div>
        <div class="col s6 m6 l6">
            <img src="content/icons/Icon_{pid}.png" height="100" alt="{pid}">
            <a class="btn-floating btn-small color-orange modal-trigger"
               title="More information" href="#modal{pid}"><i class="material-icons">add</i></a>
        </div>

    </div>
{/each}


<span class="card-title">Selected publications</span>
<ul>
{#each person.publications as pid}
    <li>
        {#if pid in publications}
            <Publication publication={publications[pid]} /><br />
        {:else}
            <p>{pid}</p>
        {/if}

    </li>
{/each}
</ul>


