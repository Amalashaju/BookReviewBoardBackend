const mongoose = require('mongoose')

const connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(()=>{
    console.log('mongodb connection successfull');
    
}).catch((err)=>{
    console.log(`mongodb connection failed due to ${err}`);
    
})