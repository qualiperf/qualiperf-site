# Qualiperf web page
* Code and content for webpage at [https://qualiperf.de/](https://qualiperf.de/).
* This project is developed in [Svelte](https://svelte.dev/).

## Development server
To start a local development server change in the `qualiperf-project`
```
cd qualiperf-project
```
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

## Update site
The site is currently run in the denbi-cloud at

The site can be updated using the `deploy.sh` script.
```bash
ssh server
cd /var/git/qualiperf
./deploy.sh
```
**Certificate renewal**  
To update the certificates use
```bash
ssh server
sudo certbot certonly --webroot -w /usr/share/nginx/letsencrypt -d qualiperf.de -d www.qualiperf.de --dry-run
# sudo service nginx stop
# sudo certbot renew
# sudo service nginx start
```

## Deployment
The deployment requires
1. checkout latest code
2. setup certificates (`https`)
3. start containers which build the site
4. setup nginx proxy
5. forward domain to IP

### 1. Checkout code
Initial setup
```bash
sudo mkdir -p /var/git
sudo chown -R $USER:$USER /var/git
cd /var/git
git clone https://github.com/qualiperf/qualiperf-site.git
cd qualiperf-site
./deploy.sh
```
This will start the `nginx` and `svelte` containers
```bash
curl localhost:8887
```

### 2. HTTPS certificates
To have access via https the certificates must be setup.

**Initial certificates**
```
# https certificates
sudo add-apt-repository ppa:certbot/certbot
sudo apt-get update
sudo apt-get install -y certbot

# create certificates
sudo service nginx stop
sudo certbot certonly 
> qualiperf.de www.qualiperf.de
sudo service nginx start
```


### 3. Start containers
The website can be deployed using `docker` and `docker-compose`. The `deploy.sh`
shell script shows how to start the containers on a given server.

```bash
ssh server
cd /var/git/qualiperf-site
./deploy.sh
```
One can check access to the server by
```
curl localhost:8887
```
  
### 4. Setup nginx proxy
This local server must then be made accessible to the 
 outside using a load balancer / nginx server (proxing requests)
Nginx should be installed on the server and the proxy configuration must be added
```
sudo cp /var/git/qualiperf-site/nginx/qualiperf.de /etc/nginx/sites-available/
```
activation
```
sudo ln -s /etc/nginx/sites-available/qualiperf.de /etc/nginx/sites-enabled/
sudo service nginx restart
sudo service nginx status
```

### 6. Forward domain to IP
The last step is to forward the IP to the given domain. This can be setup with the domain registrar.

## Resources
### Svelte
https://svelte.dev/

**Svelte router**: https://github.com/EmilTholin/svelte-routing
```
npm install --save svelte-routing
```

**Svelte Font awesome**: https://cweili.github.io/svelte-fa/?ref=madewithsvelte.com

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

### SCSS preprocessor
https://medium.com/@sean_27490/svelte-sapper-with-sass-271fff662da9
```
npm i -D svelte-preprocess autoprefixer node-sass
```
----
&copy; 2020-2022 Qualiperf, Matthias König.
