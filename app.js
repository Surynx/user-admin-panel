import express from 'express'
import dotenv from 'dotenv';
import connectDB from './config/connectDb.js';
import userRoute from './routes/user.js';
import adminRoute from './routes/admin.js';
import session from 'express-session';
import nocache from 'nocache';
import path from 'path';
import { fileURLToPath } from 'url';

const app=express();

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine','hbs');
app.use(express.static('public'));

app.use(session({
    secret:'mySecretkey',
    resave:false,
    saveUninitialized:true,
    cookie:{
        maxAge:1000*60*60*24
    }
}));

app.use(nocache());

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get('/',(req,res)=>{
    res.render('login');
});

connectDB();

app.use('/user',userRoute);
app.use('/admin',adminRoute);

//404 page
app.get('/:id',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','html','404.html'));
});

//error handling middleware

app.use((err,req,res,next)=>{
    if(err) {
        res.status(500).send('Server Error');
    } else {
        next();
    }
}) 



const port=process.env.PORT;

app.listen(port,()=>console.log(`Server is running in ${port}...✅`));