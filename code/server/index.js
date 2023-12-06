
const express = require('express')
const cors = require('cors') 
const bodyParser = require('body-parser') // For Form Posts
const axios = require('axios')

// Ports
const serverPort = 8080

// const router = reuire('./routes/router')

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

