<script>
    import {Link} from "svelte-routing";

    import ProjectsBar from "../ProjectsBar.svelte";
    import ResearchersBar from '../ResearchersBar.svelte';
    import Tag from '../Tag.svelte';

    import Fa from 'svelte-fa'
    import {faExternalLinkAlt, faHome, faUsers, faCogs, faPlayCircle} from '@fortawesome/free-solid-svg-icons'

    const cards = [
        { icon: faPlayCircle, title: "Take the Virtual Tour", to: "tour"},
        { icon: faCogs, title: "Discover the Projects", to: "projects" },
        { icon: faUsers, title: "Get to know the Researchers", to: "researchers"},
    ]

</script>
<style>
    .nav-orange{
        color: #ff3e00;
        background-color: white;
        text-decoration: none;
    }
</style>
<main>
    <!--<Video video="{'file': 'Summary.mp4'}"/>-->
    <div class="row">
        <h1 class="qualiperf">QualiPerf</h1>
        <h2 class="qualiperf">Quantifying Liver Perfusion-Function Relationship in Complex Resection –
            <b>A Systems Medicine Approach</b>
        </h2>
    </div>
    <div class="row">
        {#each cards as card}
            <div class="col s12 m4 l4">
                <Link  to="{card.to}">
                    <div class="card card-project">
                        <div class="card-content">
                            <Fa class="nav-orange" icon={card.icon} size="7x" />
                            <h2 class="qualiperf">{card.title}</h2>
                        </div>
                    </div>
                </Link>
            </div>
        {/each}
    </div>
    <div class="row">
        <ResearchersBar />
    </div>
    <div class="row">
        <div class="col s12">
            <Tag tag="Experiments"/>
            <Tag tag="Modeling"/>
            <Tag tag="Data integration"/>
            <Tag tag="Clinics"/>
        </div>
    </div>
    <div class="row">
        <ProjectsBar />
    </div>





    <!--
    <div class="row">
        <Video id="P4"/>
    </div>
    -->

</main>

