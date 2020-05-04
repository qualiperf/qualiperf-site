import App from './App.svelte';

import '../node_modules/materialize-css/dist/css/materialize.css'
import '../public/global.css'

// import js stuff too
import '../node_modules/materialize-css/dist/js/materialize'


// init material plugins
M.AutoInit()
document.addEventListener('DOMContentLoaded', function() {
	var elems = document.querySelectorAll('.modal');
	var instances = M.Modal.init(elems);
});

const app = new App({
	target: document.body,
	props: {
	}
});

export default app;