<script>
    import {Link} from "svelte-routing";
    import {researchers_values} from '../data.js'
    import Person from '../Person.svelte'
</script>

<main>
    <div class="row">

        <div class="col s12 m12 l12">
        {#each researchers_values as researcher (researcher.id)}
            {#if researcher.image!=null}
                <a class="modal-trigger" href="#modal{researcher.id}">
                    <img src="content/people/{researcher.id}.png" width="50" alt="{researcher.name}"
                         title="{researcher.title} {researcher.name}"/>
                </a>
            {/if}
        {/each}
        </div>

        <h1 class="qualiperf">Researchers</h1>
        {#each researchers_values as person (person.id)}
            <div class="col s12 m6 l4">
                <Person {person}/>
            </div>
        {/each}
    </div>
</main>
