<script>
	import { onMount } from 'svelte';

	let researchers_dict = {};
	let researchers = [];
	let projects_dict = {};
	let projects = [];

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
		readTextFile("/content/researchers.json", function(text){
			researchers_dict = JSON.parse(text);
			researchers = Object.keys(researchers_dict).map(function(key){
				return researchers_dict[key];
			});
			console.log(researchers_dict);
			console.log(researchers);
		});

		readTextFile("/content/projects.json", function(text){
			projects_dict = JSON.parse(text);
			projects = Object.keys(projects_dict).map(function(key){
				return projects_dict[key];
			});
			console.log(projects_dict);
			console.log(projects);
		});
    });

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
	<Tag tag="Experiments"/>
	<Tag tag="Modeling"/>
	<Tag tag="Data integration"/>
	<Tag tag="Clinics"/>
	<h2>Quantifying Liver Perfusion-Function Relationship in Complex Resection –
       <b>A Systems Medicine Approach</b>
	</h2>
	{#each researchers as researcher (researcher.id)}
		{#if researcher.image!=null}
			<img src="content/people/{researcher.id}.png" width="50"/>
		{/if}
	{/each}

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
	<div class="row">
		{#each researchers as researcher (researcher.id)}
			<div class="col s12 m8 l4">
				<Person {...researcher}/>
			</div>
		{/each}
	</div>

	<h1>Projects</h1>
	<div class="row">
		{#each projects as project (project.id)}
			<div class="col s12 m8 l4">
				<Project {...project}/>
			</div>
		{/each}
	</div>

</main>

