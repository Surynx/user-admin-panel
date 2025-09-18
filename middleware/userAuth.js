function userauth(req,res,next)
{
    if(req.session.user && req.session.user.role == 'user')
    {
        next();
    }
    else
    {
        res.redirect('/user/login');
    }
}

function isLogin(req,res,next)
{
    if(req.session.user && req.session.user.role == 'user')
    {
        res.redirect('/user/dashboard')
    }
    else
    {
        next();
    }
}

export {userauth,isLogin};