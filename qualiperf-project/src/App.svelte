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

    import Fa from 'svelte-fa'
    import {faExternalLinkAlt, faHome, faUsers, faCogs} from '@fortawesome/free-solid-svg-icons'
</script>

<Router url="{url}">
    <div class="navbar-fixed">
    <nav>
        <div class="nav-wrapper">

            <ul id="nav-mobile" class="left">
                <li>
                    <Link to="/"><Fa icon={faHome}/> Home</Link>
                </li>
                <li>
                    <Link to="projects"><Fa icon={faCogs}/> Projects</Link>
                </li>
                <li>
                    <Link to="researchers"><Fa icon={faUsers}/> Researchers</Link>
                </li>
            </ul>
            <span class="right brand-logo color-orange">&nbsp;QuaLiPerf&nbsp;</span>

        <!--
        <Link to="tour">Virtual Tour</Link>
        <Link to="lab">Virtual Lab</Link>
        -->
        </div>
    </nav>
    </div>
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

<style>
    nav {
        background-color: white;
    }

</style>