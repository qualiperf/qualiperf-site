# qualiperf-site
Code and material for static site at [https://qualiperf.de/](https://qualiperf.de/).

## Local development
### Run development server
```
docker-compose -f docker-compose-serve.yml up
```
Change the web content in the `./app/` folder.

### Build web content
```
docker-compose -f docker-compose-build.yml up
```


# Resources
## Svelte
https://svelte.dev/

https://madewithsvelte.com/svelte-material-ui

https://stackoverflow.com/questions/59313371/how-could-i-integrate-materialize-css-and-javascript-components-into-svelte
materialize
https://materializecss.com/getting-started.html
npm install materialize-css@next
npm install material-design-icons
npm install rollup-plugin-css-only

Svelte Font awesome
https://cweili.github.io/svelte-fa/?ref=madewithsvelte.com


```
npm install rollup-plugin-postcss

npm install --save-dev svelte-material-ui
npm install svelte-fa
npm install @fortawesome/free-solid-svg-icons
```

SCSS preprocessor
https://medium.com/@sean_27490/svelte-sapper-with-sass-271fff662da9
```angular2
npm i -D svelte-preprocess autoprefixer node-sass
```


## Password protection
https://www.digitalocean.com/community/tutorials/how-to-set-up-password-authentication-with-nginx-on-ubuntu-14-04

## Templates
- templates: https://jekflix.rossener.com/

----
&copy; 2020 Qualiperf.
