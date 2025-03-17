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

function loadLevels(){
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displayLevels(data.data))
}
function displayLevels(levels){
    //  get the container 
    const btnContainer = document.getElementById("btnContainer");

    // loop
    for(level of levels){

           const buttonDiv = document.createElement("div");
           buttonDiv.innerHTML = `
            <button class="btn border-[#422AD5] text-[#422AD5] hover:bg-[#422AD5] hover:text-white"><i class="fa-solid fa-book-open"></i>Lesson-${level.level_no}</button>`

            btnContainer.append(buttonDiv);
    }
}



loadLevels();
displayLevels();