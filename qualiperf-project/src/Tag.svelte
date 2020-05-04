<script>
    export let tag;
    export let project="";

    import Fa from 'svelte-fa'
    import { faFlag } from '@fortawesome/free-solid-svg-icons'

    function tagColor(tag){
        if (tag == "Modeling"){
            return "blue"
        }
        if (tag == "Experiments"){
            return "orange"
        }
        if (tag == "Clinics"){
            return "green"
        }
        if (tag == "Data integration"){
            return "red"
        }
    }

</script>
<style></style>

<div class="chip {tagColor(tag)}">
    {project}
    {tag}
</div>
