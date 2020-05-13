<script>
    // routing
    import { Router, Link, Route } from "svelte-routing";
    import Home from "./routes/Home.svelte";
    import Projects from "./routes/Projects.svelte";
    import Researchers from "./routes/Researchers.svelte";
    import PersonDetail from "./PersonDetail.svelte";
    import Tour from "./routes/Tour.svelte";
    import Lab from "./routes/Lab.svelte";

    export let url = "";
    //export let basepath = "/";

    // materialize
    import '../node_modules/materialize-css/dist/js/materialize'
    // init material plugins
    M.AutoInit()

    // modal
    document.addEventListener('DOMContentLoaded', function() {
        var elems = document.querySelectorAll('.modal');
        var options = {
            opacity: 0.8
        }
        var instances = M.Modal.init(elems, options);
    });
</script>

<Router url="{url}">
    <nav>
        <Link to="/">Home</Link>
        <Link to="projects">Projects</Link>
        <Link to="researchers">Researchers</Link>
        <!--
        <Link to="tour">Virtual Tour</Link>
        <Link to="lab">Virtual Lab</Link>
        -->
    </nav>
    <div>
        <Route path="projects" component="{Projects}" />
        <Route path="researchers" component="{Researchers}" />
        <!--<Route path="researchers/:id" component="{PersonDetail}">

        </Route>-->


        <Route path="tour" component="{Tour}" />
        <Route path="lab" component="{Lab}" />
        <Route path="/"><Home /></Route>
    </div>
</Router>
