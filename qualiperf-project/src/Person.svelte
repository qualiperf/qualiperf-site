<script>
    export let id = 'Koenig';
    export let title = 'Dr. rer. nat.';
    export let name = 'Matthias König';
    export let institute = 'Humboldt-University Berlin, Institute for Theoretical Biology, Institute for Biology, Systems Medicine of the Liver Lab';
    export let orcid = '0000-0003-1725-179X';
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

<div class="row">
    <div class="col s12 m4">
        <div class="card">
        <div class="card-content">
            <span class="card-title">{title} {name}</span>
            <a class="btn-floating halfway-fab waves-effect waves-light red"
               title="More information">
                <i class="material-icons">add</i></a>
            <table>
                <tr>
                    <td><img src="content/people/{id}.png" width="100"/><td>
                    <td>
                    {#each tags as tag}
                        <Tag {tag}/><br/>
                    {/each}
                    </td>
                </tr>
            </table>

            {institute}<br/>
            <!--
            <div class="chip">
                <img src="content/people/{id}.png" width="50" alt="Contact Person">
                {name}
            </div>
            -->
        </div>
        </div>
    </div>
</div>





