<script>
	import { onMount } from 'svelte';

	let person_dict = null;
	let researchers = null;
	let user = { loggedIn: false };

	function checkPassword() {
		user.loggedIn = !user.loggedIn;
	}

	function readTextFile(file, callback) {
		var rawFile = new XMLHttpRequest();
		rawFile.overrideMimeType("application/json");
		rawFile.open("GET", file, true);
		rawFile.onreadystatechange = function() {
			if (rawFile.readyState === 4 && rawFile.status == "200") {
				callback(rawFile.responseText);
			}
		}
		rawFile.send(null);
	}
    onMount(async () => {
        // const res = await fetch(`https://jsonplaceholder.typicode.com/photos?_limit=20`);
        //photos = await res.json();

		readTextFile("/content/researchers.json", function(text){
			person_dict = JSON.parse(text);
			researchers = Object.keys(person_dict).map(function(key){
				return person_dict[key].id;
			});
			console.log(person_dict);
			console.log(researchers);
		});

    });

	//


	/*
	var project_dict = null;
	readTextFile("/content/projects.json", function(text){
		project_dict = JSON.parse(text);
		console.log(project_dict);
	});
	// get values
	var projects = Object.keys(project_dict).map(function(key){
		return project_dict[key];
	});
	console.log(projects);
	 */


	import Fa from 'svelte-fa'
	import { faFlag } from '@fortawesome/free-solid-svg-icons'
	import Person from './Person.svelte'
    import Project from './Project.svelte'
	import Tag from './Tag.svelte'

</script>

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

<main>
	<h1>QualiPerf</h1>
	<h2>Quantifying Liver Perfusion-Function Relationship in Complex Resection –
       <b>A Systems Medicine Approach</b>
	</h2>
	<div class="row">
		<form class="col s12">
			<div class="row">
				<div class="input-field">
					<input id="password" type="password" class="validate">
					<label for="password">Password</label>
				</div>
			</div>
		</form>
	</div>

	<h1>Researchers</h1>

	<Tag tag="Modeling"/>
	<Tag tag="Experiments"/>
	<Tag tag="Data integration"/>
	<Tag tag="Clinics"/>

	<p>{console.log(researchers)}</p>
	{#each researchers as researcher (researcher.id)}
		<!--
		<Person {...researcher}/><br/>
		-->
			{researcher}
	{/each}

	<p>{researchers}</p>

	<Person />



	<h1>Projects</h1>
	<Project />

</main>

