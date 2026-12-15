<script>
    import {researchers_values} from '../data.js';

    import ResearchersBar from '../ResearchersBar.svelte';
    import ResearcherCard from '../ResearcherCard.svelte'
</script>

<main>
    <div class="row">
        <ResearchersBar />

        <h1 class="qualiperf">Researchers</h1>
        {#each researchers_values as researcher (researcher.id)}
            <div class="col s12 m4 l2">
                <ResearcherCard {researcher}/>
            </div>
        {/each}
    </div>
</main>
