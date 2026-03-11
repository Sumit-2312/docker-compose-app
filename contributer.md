## Manual installation
    - install node js locally
    - clone the repo
    - install dependencies ( npm i )
    - run the mongoDb locally
        - using docker 
            - create volume ( docker volume create mongo-db-data )
            - run mongodb using docker (  docker run --name MongoDb-container -p 27017:27017 mongo )
        - install mongoDb locally
        - go to mongoDb official website and get yourself a url string
    - update the env file ( PORT and DATABASE_URL) - make sure to use localhost in DATABASE_URL instead of container name
    - run ( npm run start )

## Docker installation
    - install docker locally
    - create a network ( docker network create my-network )
    - create the volume ( docker volume create mongo-db-data )
    - run mongo container ( docker run --name MongoDb-container --network my-network -v  mongo-db-data:/data/db -p 27017:27017 mongo)
    - build the current app using docker ( docker build -t node-app-container:1 . )
    - run the current app using docker ( docker run --network my-network -p 3000:3000 node-app-container )

## Docker-compose installation
    - install docker, docker-compose locally
    - run ( docker-compose up )