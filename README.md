# qualiperf-site
Code and content for webpage at [https://qualiperf.de/](https://qualiperf.de/).

## Development server
Install dependencies via
```
npm install
```
Run development server
```
npm run dev
```

Build web content
```
npm run build
```
## Deployment
Server
```bash
ssh 141.20.66.64
``` 

### HTTPS certificates
Initial certificates
```
# https certificates
sudo add-apt-repository ppa:certbot/certbot
sudo apt-get update
sudo apt-get install -y certbot

# initial certificates
sudo service nginx stop
sudo certbot certonly 
-> qualiperf.de www.qualiperf.de
-> /etc/letsencrypt/live/qualiperf.de/fullchain.pem
sudo service nginx start
```
Certificate renewal
``` 
sudo service nginx stop
sudo certbot renew
sudo service nginx start
```
### Nginx configuration
```
sudo cp /var/git/qualiperf-site/nginx/qualiperf.de /etc/nginx/sites-available/
```
activation
```
sudo ln -s /etc/nginx/sites-available/qualiperf.de /etc/nginx/sites-enabled/
sudo service nginx restart
sudo service nginx status
```

Password protection
https://www.digitalocean.com/community/tutorials/how-to-set-up-password-authentication-with-nginx-on-ubuntu-14-04


### Deployment
Initial setup
```bash
# download code
cd /var/git
git clone https://github.com/qualiperf/qualiperf-site.git
```
Update
```
# get latest code
cd /var/git/qualiperf-site

# build web content
# shut down all containers (remove images and volumes)
git pull
docker-compose -f docker-compose-production.yml down --volumes --rmi local
docker-compose -f docker-compose-production.yml build --no-cache
docker-compose -f docker-compose-production.yml up --detach

# check that working
curl localhost:8887
```
## Resources
### Svelte
https://svelte.dev/

Svelte router
https://github.com/EmilTholin/svelte-routing
```
npm install --save svelte-routing
```

Svelte Font awesome
https://cweili.github.io/svelte-fa/?ref=madewithsvelte.com

```
npm install rollup-plugin-postcss
npm install --save-dev svelte-material-ui
npm install svelte-fa
npm install @fortawesome/free-solid-svg-icons
```

### Materialize
https://stackoverflow.com/questions/59313371/how-could-i-integrate-materialize-css-and-javascript-components-into-svelte
https://materializecss.com/getting-started.html
```
npm install materialize-css@next
npm install material-design-icons
npm install rollup-plugin-css-only
```

### Video.js
```
npm install video.js
```
https://github.com/brightcove/videojs-playlist/blob/HEAD/docs/api.md

### SCSS preprocessor
https://medium.com/@sean_27490/svelte-sapper-with-sass-271fff662da9
```angular2
npm i -D svelte-preprocess autoprefixer node-sass
```

# Password authentification 
https://www.digitalocean.com/community/tutorials/how-to-set-up-password-authentication-with-nginx-on-ubuntu-14-04

sudo sh -c "echo -n 'qualiperf:' >> /etc/nginx/.htpasswd"
sudo sh -c "openssl passwd -apr1 >> /etc/nginx/.htpasswd"

# nginx configuration
sudo ln -s /etc/nginx/sites-available/qualiperf.de /etc/nginx/sites-enabled/
----
&copy; 2020 Qualiperf.
