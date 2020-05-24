<script>
    import {videos} from './data.js';
    //import videojs from 'video.js';
    export let id;

    $: video = videos[id];
    $: source = "/content/videos/" + video.file
</script>

<video
        id="video-{id}"
        class="video-js"
        controls
        preload="auto"
        width="1280"
        height="528"
>
    <source src="{source}" type="video/mp4">
    <p class="vjs-no-js">
        To view this video please enable JavaScript, and consider upgrading to a
        web browser that
        <a href="https://videojs.com/html5-video-support/" target="_blank"
        >supports HTML5 video</a
        >
    </p>
</video>


<style>
    video {
        width: 90%;
        height: 90%;
    }
</style>