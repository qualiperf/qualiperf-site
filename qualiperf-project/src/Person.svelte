<script>
    export let id = 'Koenig';
    export let title = 'Dr. rer. nat.';
    export let name = 'Matthias König';
    export let institute = 'Humboldt-University Berlin, Institute for Theoretical Biology, Institute for Biology, Systems Medicine of the Liver Lab';
    export let orcid = '0000-0003-1725-179X';
    export let image = null
    export let websites = ['https://livermetabolism.com/cv/', 'https://github.com/matthiaskoenig/']
    export let projects = ['Qualiperf', 'P3']
    export let tags = ['Modeling', 'Data integration']
    export let publications = ["Berndt2018", "Medley2018"]

    import Fa from 'svelte-fa'
    import { faFlag } from '@fortawesome/free-solid-svg-icons'

    import Tag from './Tag.svelte'
</script>
<style>

</style>


<div class="card small">
    <div class="card-content">
        <span class="card-title"><i>{title}</i> {name}
        </span>
        <table>
            <tr>
                <td>{#if image!=null}
                    <img src="content/people/{id}.png" width="100"/>
                    {:else}
                    <img src="content/people/NoImage.png" width="100"/>
                    {/if}
                    <a class="btn-floating btn-small red"
                       title="Details"><i class="material-icons">add</i></a>
                </td>
                <td>
                {#each tags as tag}
                    <Tag {tag}/><br/>
                {/each}<br/>
                {#each projects as project}
                    <div class="chip">
                        {project}
                    </div>
                {/each}<br/>



                </td>
            </tr>
        </table>
        {institute}

        <!--
        <div class="chip">
            <img src="content/people/{id}.png" width="50" alt="Contact Person">
            {name}
        </div>
        -->
    </div>
</div>
