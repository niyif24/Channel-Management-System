
const express = require('express')
const cors = require('cors') 
const bodyParser = require('body-parser') // For Form Posts
// const router = require('./routes/router')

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



// setup port
const port = 8080

const server = app.listen(port,()=> {
    console.log(`Server is running on port ${port}`)
})

