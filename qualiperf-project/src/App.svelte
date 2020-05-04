<script>
	let user = { loggedIn: false };

	function checkPassword() {
		user.loggedIn = !user.loggedIn;
	}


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
				<div class="input-field col s6">
					<input id="password" type="password" class="validate">
					<label for="password">Password</label>
				</div>
			</div>
		</form>
	</div>

	<h1>Researchers</h1>
	<!--
	<Tag tag="Modeling"/>
	<Tag tag="Experiments"/>
	<Tag tag="Data integration"/>
	<Tag tag="Clinics"/>
	-->
	<Person />


	<h1>Projects</h1>
	<Project />

</main>

