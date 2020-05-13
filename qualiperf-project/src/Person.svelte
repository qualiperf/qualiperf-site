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

    import PersonDetail from './PersonDetail.svelte'
    import Tag from './Tag.svelte'
</script>
<style>
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
    .card-person {
        min-height: 450px;
    }
</style>


<div class="card card-person">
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

        <a class="modal-trigger" href="#modal{person.id}"><img src="content/people/{person.id}.png" width="100" alt="{person.name}"/></a>
        {#each person.tags as tag}
            <Tag {tag}/>
            <br/>
        {/each}<br/>
        {person.institute}<br />

        {#each person.projects as pid}
            <div class="chip">
                <a class="modal-trigger" href="#modal{pid}">{pid}</a>
            </div>
        {/each}
    </div>
</div>



