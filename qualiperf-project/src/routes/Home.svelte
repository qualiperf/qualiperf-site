<script>
    import videojs from 'video.js';

    import ProjectsBar from "../ProjectsBar.svelte";
    import ResearchersBar from '../ResearchersBar.svelte';
    import Tag from '../Tag.svelte';
    import Video from '../Video.svelte';
</script>

<main>
    <!--<Video video="{'file': 'Summary.mp4'}"/>-->
    <div class="row">
        <h1 class="qualiperf">QualiPerf</h1>

        <ResearchersBar />

        <h2 class="qualiperf">Quantifying Liver Perfusion-Function Relationship in Complex Resection –
            <b>A Systems Medicine Approach</b>
        </h2>

        <ProjectsBar />

        <div class="col s12">
            <Tag tag="Experiments"/>
            <Tag tag="Modeling"/>
            <Tag tag="Data integration"/>
            <Tag tag="Clinics"/>
        </div>
    </div>
</main>

