<script>
	export let name;
	let access = false;

    import Fa from 'svelte-fa'
    import { faFlag } from '@fortawesome/free-solid-svg-icons'


    import Textfield from '@smui/textfield';
	import Person from './Person.svelte'
    import Project from './Project.svelte'

    let superText = '';
</script>

<main>
	<h1>QualiPerf</h1>
	<h2>Quantifying Liver Perfusion-Function Relationship in Complex Resection –
       <b>A Systems Medicine Approach</b>
	</h2>
	<!--
       <Fa icon={faFlag} /> Flag

       <Button on:click={() => alert('Clicked!')}>Just a Button</Button>

       <Fab on:click={() => alert('Clicked!')} extended>
         <Icon class="material-icons" style="margin-right: 12px;">favorite</Icon>
         <Label>Extended FAB</Label>
       </Fab>
       -->
	<p>

		<Textfield type="password"
				bind:value={superText}
				label="Password"
				input$aria-controls="super-helper"
		/>
	</p>
	<Person />
	<Project />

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