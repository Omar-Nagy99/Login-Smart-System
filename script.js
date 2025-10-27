var suname = document.getElementById("signupName");
var suemail = document.getElementById("signupEmail");
var supassword = document.getElementById("signupPassword");

var siemail = document.getElementById("signinEmail");
var sipassword = document.getElementById("signinPassword");


function empty(){
 return!(suname.value.trim()==""||suemail.value.trim()==""||supassword.value.trim()=="") 
}


var suarray=JSON.parse(localStorage.getItem("users"))||[      ];


const nameRegex = /^[A-Za-z ]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+.[^\s@]+$/;
const passwordRegex = /^.{6,}$/;



function validate(){
 if(!empty()){

    return "all inputs required" ;
 }
 if (!nameRegex.test(suname.value.trim())) {
    return "name at least 3 letters" ;
    
 }

 if (!emailRegex.test(suemail.value.trim())) {
    return "enter valid email" ;
    
 }

 if (!passwordRegex.test(supassword.value.trim())) {
    return "password must be 6 chars+" ;
    
 }
 return null;
}


function registerd(email){
for(var i=0 ; i<suarray.length ; i++){
   if(suarray[i].email.toLowerCase()===email.toLowerCase()){
      return true ;
   }
}
return false ;

}

function signUp(){
   const error = validate()
   if(error){
      document.getElementById("exist").innerHTML=`<span class="text-danger">${error}</span>`
      return ;
   }
if(registerd(suemail.value)){

    document.getElementById("exist").innerHTML=`<span class="text-danger">email already exist</span>`
    return ;
}

const newuser = {
   name : suname.value ,
   email : suemail.value.trim() ,
   password : supassword.value.trim(),
} ;
suarray.push(newuser)

localStorage.setItem("users" , JSON.stringify(suarray));

document.getElementById("exist").innerHTML=`<span class="text-success">Success</span>`;
}


// ============================login========================


function login(){
if(siemail.value.trim()=="" ||sipassword.value.trim()==""){

   document.getElementById("incorrect").innerHTML=`<span class="text-danger">All inputs is required</span>`;
   return ;
}



   var founduser = null 




   for(var i = 0 ; i<suarray.length; i++){
      const user =suarray[i];
      if(user.email.toLowerCase()===siemail.value.toLowerCase() 
         && user.password  ==sipassword.value.trim()){
         
            founduser = user
             break;
      }
   }
if(founduser){
   localStorage.setItem("username",founduser.name);

location.replace("welcome.html");


}else{document.getElementById("incorrect").innerHTML=`<span class="text-danger">incorrect email or password</span>`;};


}


// ==============================welcome=========

const usern = localStorage.getItem("username")
if (usern && document.getElementById("wname")) {
   document.getElementById("wname").textContent=`welcome ${usern}`
}



function logout(){
   localStorage.removeItem("username");

   location.replace("index.html");

   
   
}