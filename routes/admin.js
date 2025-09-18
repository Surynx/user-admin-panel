import express from 'express';
import { renderLogin,auth,renderDash,addUser,deleteUser,editUser,logout } from '../controllers/adminController.js';
import {adminauth , isLogin , isAdmin} from '../middleware/adminAuth.js'

const route=express.Router();

route.get('/login',isLogin,renderLogin);

route.get('/dashboard',isAdmin,adminauth,renderDash);

route.post('/login',auth);

route.post('/add',addUser);

route.delete('/delete/:id',deleteUser);

route.patch('/edit/:id',editUser);

route.get('/logout',logout);

export default route;