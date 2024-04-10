# Team-29 Source Code 

- Contributor: Jia Chau

This README file serves as a guide to set up the project and run the application on your local machine.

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

## Setting Up `.env`

You will need to create a `.env` file in both the `/client` and `/server` directories on your local machine to integrate the front-end and back-end.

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

Due to security reasons, the password for the database is not included in the `.env` file. Please contact the contributor for the password.

## URLs
For Client: 
Enter [http://localhost:3000](http://localhost:3000) in your browser to view the application.

For Server:
Enter [http://localhost:8080](http://localhost:8080) in your browser to view the application.

## Testing

To run the tests, run the following command in the `/server` directory:

```bash
npm test
```

## Run the application using Docker

Running the application using Docker is an alternative as you do not neeed to install Node.js or any other dependencies on your machine.

Before you begin, ensure that you have Docker installed on your machine. You can download and install Docker from the [official Docker website](https://www.docker.com/products/docker-desktop).

To run the server using Docker, run the following command in the `/server` directory:

```bash
docker build -t team-29-node-image .
docker run -p 8080:8080 --name team-29-docker-node-app team-29-node-image
```

To run the client using Docker, run the following command in the `/client` directory:

```bash
docker build -t team-29-client-image .
docker run -p 80:80 --name team-29-docker-client-app team-29-client-image
```

To verify that the application is running, enter [http://localhost](http://localhost) in your browser.