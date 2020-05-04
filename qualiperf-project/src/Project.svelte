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
    img {
        object-fit: cover;
        width:320px;
        height:180px;
    }
    .card-h {
        height: 600px;
    }
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>

<div class="card card-h">

    <div class="card-image">
        <img src="content/icons/Icon_{id}.png">
    </div>

    <div class="card-content">
        {#each tags as tag}
            <Tag {tag}/>
        {/each}
        <span class="card-title"><b>{id}</b> {title}</span>
        <p>{summary.substring(0, 300) + "..."}</p>
        <a class="btn-floating halfway-fab waves-effect waves-light color-orange"
           title="More information">
            <i class="material-icons">add</i></a>
        <!--
        {#each researchers as researcher}
            <img src="content/people/{researcher.id}.png" height="30">
        {/each}
        -->

    </div>
</div>




