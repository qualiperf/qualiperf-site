<script>
    import { projects, researchers } from './data.js'

    export let id;
    export let title;
    export let summary;
    export let tags = [];
    export let people = [];

    import Tag from './Tag.svelte'
</script>
<style>
    img {
        object-fit: cover;
        width:320px;
        height:180px;
    }
    .card-h {
        height: 700px;
    }
    .color-orange {
        color: #ff3e00;
        background-color: #ff3e00;
    }
</style>

<div class="card card-h">

    <div class="card-image">
        <a class="btn-floating halfway-fab waves-effect waves-light color-orange"
           title="More information">
            <i class="material-icons">add</i></a>
        <img src="content/icons/Icon_{id}.png">
    </div>


    <div class="card-content">
        <!--
        {#each people as pid}
            <img src="content/people/{researchers[pid].image}" height="30">
        {/each}
        -->

        {#each tags as tag}
            <Tag {tag}/>
        {/each}
        <span class="card-title"><b>{id}</b> {title}</span>
        <p>{summary.substring(0, 300) + "..."}</p>

        <!--
        {#each researchers as researcher}
            <img src="content/people/{researcher.id}.png" height="30">
        {/each}
        -->

    </div>
</div>




