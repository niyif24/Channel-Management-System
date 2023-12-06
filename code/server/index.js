
const express = require('express')
const cors = require('cors') 
const bodyParser = require('body-parser') // For Form Posts
const axios = require('axios')
const mysql = require('mysql')

// Create a connection to the database
const connection = mysql.createConnection({
    host: 'your-database-host',
    user: 'admin',
    password: 'REMOVED',
    database: 'cms'
});

// Connect to the database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MariaDB:', err);
        return;
    }
    console.log('Connected to MariaDB!');
    // Perform additional tasks if needed
});

// Ports
const serverPort = 8080

// Run Server
const app = express() 

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))

const corsOptions = {
    origin: '*',
    credential: true,
    optionSuccessStatus: 200 // return status for success
}

app.use(cors(corsOptions))
// Setup api
// app.use('/' , router)


app.get('/api/data', (req,res) => {

    const data = {
      message: "Test Succsful"
    }

    res.send(data);

});

const server = app.listen(serverPort,()=> {
    console.log(`Server is running on port ${serverPort}`)
})

// Close the connection when the app exits
process.on('SIGINT', () => {
    connection.end();
    process.exit();
});