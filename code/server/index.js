
const express = require('express')
const cors = require('cors') 
const bodyParser = require('body-parser') // For Form Posts
const mysql = require('mysql')
const dotenv = require('dotenv')
const tests = require('./routes/tests')

// Run Server
const app = express() 

// Middleware
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))

const corsOptions = {
    origin: '*',
    credential: true,
    optionSuccessStatus: 200 // return status for success
}

app.use(cors(corsOptions))
app.use('/api/tests', tests)

// Load environment variables from .env file
dotenv.config();

// Create a connection to the database
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
});

// Connect to the database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MariaDB:', err);
        return;
    }
    console.log('Connected to MariaDB!');
});

// Listen for requests
const server = app.listen(process.env.PORT,()=> {
    console.log(`Server is running on port ${process.env.PORT}`)
})

// Close the connection when the app exits
process.on('SIGINT', () => {
    connection.end();
    process.exit();
});