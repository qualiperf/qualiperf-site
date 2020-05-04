<script>
    // import js stuff too
    import '../node_modules/materialize-css/dist/js/materialize'

    // init material plugins
    M.AutoInit()

    import {onMount, onDestroy} from 'svelte';
    import {projects, researchers} from './data.js'

    function values(d) {
        return Object.keys(d).map(function (key) {
            return d[key];
        });
    }

    const researchers_values = values(researchers);
    const projects_values = values(projects);

    // user management
    let password = ""
    let login = true

    function checkPassword(event) {
        //console.log("password: " + password)
        if (password === "qualiperf2020") {
            login = true
        } else {
            login = false
        }
        //console.log("user: " + user)
    }

    import Person from './Person.svelte'
    import Project from './Project.svelte'
    import Tag from './Tag.svelte'
</script>

<main>
    <div class="row">
        <h1>QualiPerf</h1>
        <Tag tag="Experiments"/>
        <Tag tag="Modeling"/>
        <Tag tag="Data integration"/>
        <Tag tag="Clinics"/>
        <br/>
        <h2>Quantifying Liver Perfusion-Function Relationship in Complex Resection –
            <b>A Systems Medicine Approach</b>
        </h2>

        {#each researchers_values as researcher (researcher.id)}
            {#if researcher.image!=null}
                <img src="content/people/{researcher.id}.png" width="50" alt="{researcher.name}"
                     title="{researcher.title} {researcher.name}"/>
            {/if}
        {/each}
    </div>

    {#if !login}
        <div class="row">
            <form class="col s12">
                <div class="row">
                    <div class="input-field">

                        <input id="password" type="password" class="validate" bind:value={password}
                               on:keyup={checkPassword}>
                        <label for="password">Password</label>
                    </div>
                </div>
            </form>
        </div>
    {/if}

    {#if login}
        <div class="row">

            <h1>Projects</h1>
            <div class="row">
                {#each projects_values as project (project.id)}
                    <div class="col s12 m6 l4">
                        <Project {...project}/>
                    </div>
                {/each}
            </div>

            <h1>Researchers</h1>
            <div class="row">
                {#each researchers_values as person (person.id)}
                    <div class="col s12 m12 l4">
                        <Person {person}/>
                    </div>
                {/each}
            </div>
        </div>
    {/if}
</main>

<style>
    main {
        text-align: center;
        padding: 1em;
        max-width: 240px;
        margin: 0 auto;
    }

    h1 {
        color: #ff3e00;
        text-transform: uppercase;
        font-size: 4em;
        font-weight: 100;
    }


    h2 {
        font-size: 2em;
        font-weight: 100;
    }

    @media (min-width: 640px) {
        main {
            max-width: none;
        }
    }
</style>