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