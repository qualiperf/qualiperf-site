# deploy script

git pull
docker-compose -f docker-compose-production.yml down --volumes --rmi local
docker-compose -f docker-compose-production.yml build --no-cache
docker-compose -f docker-compose-production.yml up --detach

# check that working
# curl localhost:8887