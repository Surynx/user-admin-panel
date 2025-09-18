
let editId;

function openModal(id,userId,name,email) {
    editId=userId;
    document.getElementById(id).style.display = "block";
    
    if(id=='editModal')
    {
        document.getElementById('ename').value=name;
        document.getElementById('email').value=email;
    }
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

function searchUser()
{
    const text=document.getElementById('searchBox').value;
    const filter=text.toLowerCase();
    
    const rows=document.querySelectorAll('#userTable tbody tr');

    rows.forEach((row)=>{
        const rowText=row.innerText.toLowerCase();

        row.style.display= rowText.includes(filter) ? "" : "none";
    });
}

//axios

async function deleteUser(id,btn)
{
    try{
        let res;
        const confirmDelete=window.confirm("Action Will Remove User");
        if(confirmDelete)
        {
             res=await axios.delete(`/admin/delete/${id}`);
        }

        if(res.data.success) 
        {
            btn.closest('tr').remove();
        }
        
    }catch(e) {
        console.error("Error in axios");
    }
    
}



async function updateUser()
{
    const name=document.getElementById('ename').value;
    const email=document.getElementById('email').value;

    try{
        const res=await axios.patch(`/admin/edit/${editId}`,{email:email,name:name});

        if(res.data.success)
        {
            window.location.reload();
        }
    }catch(e) {
        res.status(400).send("Update error");
    }
    
}

async function logOut()
{
    console.log('clicked')
    try {

        const res=await axios.get('/admin/logout');

        if(res.data.success)
        {
            window.location.href='/admin/login'
        }

    }catch(e) {
        console.log('logout error');
    }
}