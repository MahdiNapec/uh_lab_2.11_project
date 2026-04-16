# uh_lab_2.11_dev_project
## this is a contaierized application in development mode running 3 containers: 
  - angular (frontend code) open on port 4200
  - express nodejs (backend code) open on port 3000
  - nginx (proxy server) open on port 8080
  - 
## to run the application :
  1 - clone the repository.
  2 - run " $ docker compose up --build " ( wait the application images to build).
  3 - visit http://localhost:8080/
    
## How the application works ?
this is a simple application that can be used to learn how to develop a full stack application with angular and express. 
when your application up and running you can modify the files in frontend and backend folders and you will see the changes imediately. 

## technical details: 
the only port that is open is port 8080 of the nginx proxy server that passes client routes bases on the request url: 
  - if request is http://localhost:8080/ the nginx passes the request to angular container to handle it.
  - if request is http://localhost:8080/api/ the nginx passes the request to express app to handle it.
