const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    dprice:{
        type:Number,
        required:true
    },
    imageurl:{
        type:String,
        required:true
    },
    userMail: {   
    type: String,
    required: true
  }

})

const books = mongoose.model("books",bookSchema)
module.exports = books