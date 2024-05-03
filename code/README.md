# Team-29 Source Code 

- Document Contributor: Jia Chau

This README file serves as a guide to set up the project and run the application on your local machine.

## Setting Up `.env`

You will need to manually create a `.env` file in both the `/client` and `/server` directories on your local machine to integrate the front-end and back-end.

In the `/client` directory, create a `.env` file and add the following:

```bash
REACT_APP_LOCAL_HOST=true
```

In the `/server` directory, create a `.env` file and add the following:

```bash
DB_HOST=your-database-host
DB_USERNAME=admin
DB_PORT=3306
DB_PASSWORD=your-password
DB_DATABASE=cms
PORT=8080
``` 

Due to security reasons, the password for the database is not disclosed here. Please contact the contributor for the password.

## Quickstart

In two separate terminals, `cd` to `/client` and `/server` respectively, run:

```bash
npm i
```
to install all the required dependencies before running the app.

Then run :
```bash
npm start
```

to start the application.

*In the server terminal, you should see the following message:
```bash
Server is running on port 8080
Connected to the database
```

In the event that you don't see the message, please ensure you are not connected to the eduroam network as it may block the connection to the database. Switch to a different network and try again.

## URLs
For Client: 
Enter [http://localhost:3000](http://localhost:3000) in your browser to view the application.

For Server (testing purposes only):
Enter [http://localhost:8080](http://localhost:8080) in your browser to view the application. If the server is running, the browser should display the message "Cannot Get /".

## Run the application using Docker

Running the application using Docker is an alternative as you do not need to install node environment or any other dependencies on your machine.

Before you begin, ensure that you have Docker installed on your machine. You can download and install Docker from the [official Docker website](https://www.docker.com/products/docker-desktop).

To run the server using Docker, navigate to and run the following command in the `/server` directory:

```bash
docker build -t team-29-server-image .
docker run -p 8080:8080 --name team-29-docker-server-app team-29-server-image
```

In a separate terminal, to run the client using Docker, navigate to and run the following command in the `/client` directory:

```bash
docker build -t team-29-client-image .
docker run -p 80:80 --name team-29-docker-client-app team-29-client-image
```

To verify that the application is running, enter [http://localhost](http://localhost) in your browser.