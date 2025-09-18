import Admin from "../model/admin.js";
import bcrypt from 'bcrypt';
import User from '../model/user.js'
import { isValidObjectId, Mongoose } from "mongoose";

function renderLogin(req, res) {

    res.render('adminLogin');
}

function logout(req,res)
{
    req.session.destroy();
    res.status(200).send({success:true});
}

async function renderDash(req,res)
{
    try
    {
        const users=await User.find();
        res.render('adminDashboard',{users:users});
    }catch(e) {
        res.status(404).send('Failed to load Dashboard');
    }
    
}

async function auth(req, res) {
    try {
        const { email, password } = req.body;

        if(!email || !password)
        {
            return res.render("adminLogin", { message: "Empty Fields" })
        }

        const userExist = await Admin.findOne({ email: email });

        if (userExist) {

            const isMatch = await bcrypt.compare(password, userExist.password)

            if (isMatch) {

                req.session.user={role:'admin'}

                return res.redirect('/admin/dashboard');
            }
            else {
                return res.render("adminLogin", { message: "Invalid Password" })
            }
        }
        else {
            return res.render("adminLogin", { message:'Wrong Admin Credentials' });
        }
    }catch(e)
    {
        res.status(404).send("Admin Auth Server error");
    }
    

}

async function addUser(req,res)
{
    const {name , email , password}=req.body;
    
    const saltRound=5;
    const hashed=await bcrypt.hash(password,saltRound);

    const user=await User.create({
        email:email,
        name:name,
        password:hashed
    });

    await user.save();

    return res.redirect('/admin/dashboard');
}

async function deleteUser(req,res)
{
    const id=req.params.id;

    if(isValidObjectId(id))
    {
        await User.findByIdAndDelete(id);
    }
    else
    {
        res.status(404).send("404");
    }

    return res.status(200).json({success:true});
}

async function editUser(req,res)
{
    const id=req.params.id;
    const {email,name}=req.body;

    await User.findByIdAndUpdate(id,{email:email,name:name});

    res.status(200).json({success:true});


}

export { renderLogin, auth , renderDash , addUser, deleteUser , editUser , logout}