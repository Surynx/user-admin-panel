function adminauth(req,res,next)
{
    if(req.session.user && req.session.user.role == "admin")
    {
        next();
    }
    else
    {
        res.redirect('/admin/login')
    }
}

function isLogin(req,res,next)
{
    if(req.session.user && req.session.user.role == "admin")
    {
        res.redirect('/admin/dashboard')
    }
    else
    {
        next();
    }
}

function isAdmin(req,res,next)
{
    if(req.session.user && req.session.user.role != "user")
    {
        next();
    }
    else
    {
        res.send("Denied Access");
    }
}



export {adminauth,isLogin,isAdmin};