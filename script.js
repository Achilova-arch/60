const btn=document.getElementById("btn");
const eye=document.getElementById("eye");
const modme=document.getElementById("modme");
const parol=document.getElementById("parol");
const errorr=document.getElementById("errorr");
eye.addEventListener("click",()=>{
    if(parol.type=="password"){
        parol.type="text";
    }else{
        parol.type="password";
    }
});


parol.addEventListener("input",()=>{
    console.log("jhg");
    if(modme.value.trim().length>3&&parol.value.trim().length>3){
        
        btn.style.backgroundColor="orangered";
        btn.disable=false;
    }else{
        btn.style.backgroundColor="#f69e86";
    }
});
btn.addEventListener("click",()=>{
    if(parol.value=="4321" && modme.value=="34560"){

    }else{
        errorr.style.display="block";
    }
})