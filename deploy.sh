# -----------------------------------------------------------------------------
# qualiperf-site deployment
# -----------------------------------------------------------------------------
# After spinning up the containers check that everything is running via
#   docker container ls
# The site can be accessed via
#   curl localhost:8887
# -----------------------------------------------------------------------------
# After changing the server configuration use
#  sudo cp /var/git/qualiperf-site/nginx/qualiperf.de /etc/nginx/sites-available/
#  sudo service nginx restart
#  sudo service nginx status
# -----------------------------------------------------------------------------
git pull
docker-compose -f docker-compose-production.yml down --volumes --rmi local
docker-compose -f docker-compose-production.yml build --no-cache
docker-compose -f docker-compose-production.yml up --detach
