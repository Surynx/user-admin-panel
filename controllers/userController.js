import session from 'express-session';
import User from '../model/user.js'
import bcrypt from 'bcrypt';

function renderLogin(req,res)
{
    res.render('Userlogin');
}

function renderSignup(req,res)
{
    res.render('signup');
}

function logout(req,res)
{
    req.session.destroy();
    res.redirect('/user/login');
}

function renderDash(req,res)
{
    res.render('userDashboard',{name:req.session.user.name});
}

async function auth(req,res)
{
    try{
    
    const {email,password}=req.body;

    if(email=="" && password=="")
    {
        return res.render('userLogin',{message:"Empty Field !"})
    }
    
    const userauth=await User.findOne({email:email});

    if(userauth)
    {
        const dbPass=userauth.password
        const valid=await bcrypt.compare(password,dbPass);

        if(valid)
        {
            req.session.user={role:'user',name:userauth.name};
            
            return res.redirect('/user/dashboard');
        }
        else
        {
            return res.render('userLogin',{message:"Incorrect password"})
        }
    }
    else
    {
        return res.render('userLogin',{message:"User not found"})
    }
    }catch(e)
    {
        res.status(404).send(e);
    }
    
}

async function signupUser(req, res) {
    try {
        const { email, username, password } = req.body

        const existUser = await User.findOne({ email: email });

        if (existUser) {
            return res.render('signup',{message:'user already exist'});
        }

        //password hashing

        const saltRound=3;
        const hashed=await bcrypt.hash(password,saltRound);

        const user = await User.create({
            email: email,
            name: username,
            password: hashed
        });

        await user.save();
        return res.render('userLogin',{message:'User created success'});
    }catch(e){
     res.status(404).send('error');   
    }
}

export { signupUser,renderLogin,renderSignup,auth,renderDash,logout };
