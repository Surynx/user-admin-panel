function formValidate(event)
{
    const mail=document.getElementById('mail').value;
    const name=document.getElementById('name').value;
    const pass=document.getElementById('pass').value;
    const confPass=document.getElementById('confPass').value;

    event.preventDefault();

    if(mail=="" || name=="" || pass=="" || confPass=="")
    {
        Swal.fire("Empty fields!");
        return false;
    }
    else if(pass != confPass)
    {
        Swal.fire("Password Miss match..!");
        return false;
    }

    event.target.submit();
    return true;
}