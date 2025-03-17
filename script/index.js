// document.getElementById("loginBtn").addEventListener("click",function(){
//     const password = document.getElementById("password").value ;
//     if(password === "123456"){
//         alert("Login Successful!");
//         document.getElementById("navbar").style.display = "block";
//         document.getElementById("banner").style.display = "none";
//         document.getElementById("main").style.display = "block";
        
//     }
//     else{
//         alert("Enter the correct username and password")
//     }
// })


document.getElementById("faqBtn").addEventListener("click",function(){
    const faqSec = document.getElementById("faqSec");
    window.scrollTo({
        top:faqSec.offsetTop-100,
        behavior:"smooth"
    })
})

document.getElementById("learnBtn").addEventListener("click",function(){
    const learnSec = document.getElementById("learningSec");
    window.scrollTo({
        top:learnSec.offsetTop-100,
        behavior:"smooth"
    })
})