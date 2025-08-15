require('dotenv').config()
const express = require('express')
const  cors = require('cors')
const route = require('./routes')
require('./databaseconnection')

const bookreviewboard = express()
bookreviewboard.use(cors())
bookreviewboard.use(express.json())
bookreviewboard.use(route)

PORT=4002 || process.env.PORT

bookreviewboard.listen(PORT,()=>{
    console.log(`server running successfully at port number ${PORT}`);
    
})