document.getElementById("formcontainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let mobile=document.getElementById("mobile").value;

    // console.log(name,email,password,mobile);
    let formData={
        name : name,
        email : email,
        password : password,
        mobile : mobile,
    };

    localStorage.setItem("userDetails",JSON.stringify(formData));
    alert("registeration sucessfull");
    window.location.href="./login.html";
})