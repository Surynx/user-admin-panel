import express from 'express';
import { signupUser,renderLogin,renderSignup,auth,renderDash,logout } from '../controllers/userController.js'
import { userauth,isLogin } from '../middleware/userAuth.js';

const route=express.Router();

route.get('/login',isLogin,renderLogin);

route.get('/signup',isLogin,renderSignup);

route.post('/signup',signupUser);

route.get('/dashboard',userauth,renderDash);

route.post('/login',auth);

route.post('/logout',logout);


export default route;