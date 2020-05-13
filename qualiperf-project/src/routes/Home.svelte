<script>
    import {researchers_values} from '../data.js'

    import Tag from '../Tag.svelte'
</script>

<main>
    <div class="row">
        <h1 class="qualiperf">QualiPerf</h1>
        <Tag tag="Experiments"/>
        <Tag tag="Modeling"/>
        <Tag tag="Data integration"/>
        <Tag tag="Clinics"/>
        <br/>
        <h2 class="qualiperf">Quantifying Liver Perfusion-Function Relationship in Complex Resection –
            <b>A Systems Medicine Approach</b>
        </h2>
        {#each researchers_values as researcher (researcher.id)}
            {#if researcher.image!=null}
                <a class="modal-trigger" href="#modal{researcher.id}">
                    <img src="content/people/{researcher.id}.png" width="50" alt="{researcher.name}"
                         title="{researcher.title} {researcher.name}"/>
                </a>
            {/if}
        {/each}
    </div>
</main>

