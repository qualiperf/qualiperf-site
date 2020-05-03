<script>
	export let name;
	import Fa from 'svelte-fa'
	import { faFlag } from '@fortawesome/free-solid-svg-icons'
	import Person from './Person.svelte'
    import Project from './Project.svelte'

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
				<div class="input-field col s12">
					<input id="password" type="password" class="validate">
					<label for="password">Password</label>
				</div>
			</div>
		</form>
	</div>
	<div class="chip orange">
		<Fa icon={faFlag} />
		Modeling
	</div>
	<div class="chip green">
		<Fa icon={faFlag} />
		Experiments
	</div>
	<div class="chip blue">
		<Fa icon={faFlag} />
		Clinics
	</div>
	<div class="chip red">
		<Fa icon={faFlag} />
		Data integration
	</div>

	<Person />
	<Project />

</main>

