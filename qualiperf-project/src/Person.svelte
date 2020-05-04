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
    }
    import { projects, researchers } from './data.js'

    import Fa from 'svelte-fa'
    import {faExternalLinkAlt} from '@fortawesome/free-solid-svg-icons'
    import PersonDetail from './PersonDetail.svelte'
    import Tag from './Tag.svelte'
</script>
<style>
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>


<div class="card medium">
    <div class="card-content">
        <span class="card-title"><i>{person.title}</i> {person.name}</span>
        <a class="btn-floating btn-small color-orange modal-trigger"
           title="More information" href="#modal{person.id}"><i class="material-icons">add</i></a>

        <!-- Modal Structure -->
        <div id="modal{person.id}" class="modal">
            <div class="modal-content">
                <PersonDetail {person}/>
            </div>
        </div>

        {#if person.image!=null}
            <img src="content/people/{person.image}" width="100"/>
        {:else}
            <img src="content/people/NoImage.png" width="100"/>
        {/if}

        {#each person.tags as tag}
            <Tag {tag}/>
            <br/>
        {/each}<br/>
        <p>{person.institute}
            {#each person.websites as website}
                <a href="{website}">
                    <Fa icon={faExternalLinkAlt}/>
                </a>
            {/each}
        </p>

        {#each person.projects as pid}
            <div class="chip">
                {pid}
            </div>
        {/each}


    </div>
</div>



