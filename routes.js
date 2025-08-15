const express = require('express')
const userController = require('./controllers/userController')
const bookController=require('./controllers/bookController');


const jwtMiddleware = require('./middleware/jwtMiddleware');


const route = new express.Router()

route.post('/register',userController.registerController)
route.post('/login', userController.loginController);
route.post('/add-book',jwtMiddleware,bookController.addBookController)
route.get('/view-user-books', jwtMiddleware, bookController.getBookController);

module.exports=route