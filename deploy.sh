# -----------------------------------------------------------------------------
# qualiperf-site deployment
# -----------------------------------------------------------------------------

# After spinning up the containers check that everything is running via
#   docker container ls
# The site can be accessed via
#   curl localhost:8887
# -----------------------------------------------------------------------------
git pull
docker-compose -f docker-compose-production.yml down --volumes --rmi local
docker-compose -f docker-compose-production.yml build --no-cache
docker-compose -f docker-compose-production.yml up --detach
