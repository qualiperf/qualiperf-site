<script>
    import {Link} from "svelte-routing";
    import {projects, researchers, videos_values} from '../data.js';

    import Video from '../Video.svelte';

    import videojs from 'video.js'
    //import videojs from 'videojs-playlist'

    /*
    var player = videojs('player_id',
            {
                width: 1000,
                height: 600,
                controls: true,
                autoplay: false,
                preload: 'auto'
            });

     */
    let playlist = []
    for (let k in videos_values) {
        let video = videos_values[k]
        if (video.file) {
            playlist.push({
                sources: {
                    src: "/content/videos/" + video.file,
                    type: 'video/mp4'
                },
                poster: "/content/icons/Icon_" + video.project + ".png"
            })
        }
    }
    console.log(playlist)

    // set playlist
    //var player = videojs('video');
    //console.log(player)
    //player.playlist(playlist)

    // Play through the playlist automatically.
    //player.playlist.autoadvance(0);
</script>

<!--
<video
        id="player_id"
        class="video-js"
        controls
        preload="auto"
        width="2000"
>
    <source src="/content/videos/Summary.mp4" type="video/mp4">
    <p class="vjs-no-js">
        To view this video please enable JavaScript, and consider upgrading to a
        web browser that
        <a href="https://videojs.com/html5-video-support/" target="_blank"
        >supports HTML5 video</a
        >
    </p>
</video>
-->

<main>
    <div class="row">
        <h1 class="qualiperf">Virtual Tour</h1>
        <div class="row">
            <div class="col s12 m8 l8 offset-l2 offset-m2">
                <p>
                    Welcome to the video presentation of our research consortium <b>QuaLiPerF</b>.
                    We want to investigate and quantify liver perfusion-function relationship using animal
                    experiments and integrated scale-spanning models for further clinical validation.
                </p>
                <p>
                    We will introduce our research unit, the scientific projects the and service projects in
                    the corresponding videos.
                    We will present the projects as they are scientifically related and not according to the
                    P-number representing the alphabetical order of the investigators name.
                </p>
            </div>
        </div>


        {#each videos_values as video (video.id)}
            <div class="row">
                <div class="col s12 m4 l4">
                    <Video id="{video.id}"/>
                </div>
                <div class="col s12 m4 l4 box">
                    <b>{video.id}</b> {projects[video.project].title}<br/>
                    <Link to="projects/{video.project}">
                        <img class="project" src="/content/icons/Icon_{video.project}.png"
                             alt="{video.project}"
                             title="{video.project} {projects[video.project].title}"/>
                    </Link>
                </div>
            </div>
        {/each}

    </div>
</main>

<style>
    .box {
        min-height: 250px;
    }
</style>