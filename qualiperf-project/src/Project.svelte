<script>
    export let id;
    export let title;
    export let summary;
    export let tags = [];
    export let researchers = [];

    import Tag from './Tag.svelte'
    import Fa from 'svelte-fa'
    import { faFlag } from '@fortawesome/free-solid-svg-icons'



</script>
<style>

    .card-h {
        color: #ff3e00;
    }
</style>

<div class="card">

    <div class="card-image">
        <img src="content/icons/Icon_{id}.png">
        <a class="btn-floating halfway-fab waves-effect waves-light red"
        title="More information">
            <i class="material-icons">add</i></a>
    </div>

    <div class="card-content">
        <span class="card-title"><b>{id}</b> {title}</span>
        {#each tags as tag}
            <Tag {tag}/>
        {/each}
        <p>{summary.substring(0, 300) + "..."}</p>
    </div>
</div>




