document.getElementById("formcontainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;

    let userData=JSON.parse(localStorage.getItem("userDetails"));
    if(userData.email==email && userData.password==password){
        // alert("login sucessfull")
        window.location.href="../home/home.html";
        const msg= new SpeechSynthesisUtterance("Hello your login is sucessfull welcome to Qcart india's biggest shopping");
        msg.lang="en-US";
        speechSynthesis.speak(msg);
    }else{
        alert("invaild credentails!!!!")
        window.location.reload()
    }
})