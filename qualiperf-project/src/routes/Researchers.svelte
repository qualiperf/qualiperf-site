<script>
    import {Link} from "svelte-routing";
    import {researchers_values} from '../data.js'
    import Person from '../Person.svelte'
</script>

<main>
    <div class="row">
        <h1 class="qualiperf">Researchers</h1>
        {#each researchers_values as person (person.id)}
            <div class="col s12 m6 l4">
                <Person {person}/>
            </div>
        {/each}
    </div>
</main>
