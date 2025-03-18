document.getElementById("loginBtn").addEventListener("click", function() {
    const name = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value.trim();

    if (name === "") {
        Swal.fire({
            icon: "warning",
            title: "নাম দিন!",
            text: "আপনার নাম লিখুন",
            confirmButtonText: "ঠিক আছে"
        });
        return;
    }

    if (password === "123456") {
        Swal.fire({
            icon: "success",
            title: "Login Successful!",
            text: "Welcome to the dashboard!",
            confirmButtonText: "OK"
        }).then(() => {
            document.getElementById("navbar").style.display = "block";
            document.getElementById("banner").style.display = "none";
            document.getElementById("main").style.display = "block";
        });
    } else {
        Swal.fire({
            icon: "error",
            title: "Incorrect Credentials!",
            text: "Enter the correct username and password",
            confirmButtonText: "Try Again"
        });
    }
});

document.getElementById("logoutBtn").addEventListener("click",function(){
    document.getElementById("navbar").style.display = "none";
        document.getElementById("banner").style.display = "flex";
        document.getElementById("main").style.display = "none";
        document.getElementById("name").value = "";
        document.getElementById("password").value = "";

})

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
   
    const btnContainer = document.getElementById("btnContainer");

    
    for(let level of levels){

           const buttonDiv = document.createElement("div");
           buttonDiv.innerHTML = `
            <button id = "btn-${level.level_no}" class="btn border-[#422AD5] text-[#422AD5] hover:bg-[#422AD5] hover:text-white"><i class="fa-solid fa-book-open"></i>Lesson-${level.level_no}</button>`

            btnContainer.appendChild(buttonDiv);
            // level.addEventListener("click",() => loadCards(level.level_no));
            const cardBtn = document.getElementById(`btn-${level.level_no}`);
            cardBtn.addEventListener("click",() => loadCards(level.level_no));
    }
}

function loadCards(level_id){
    showLoader();
      fetch(`https://openapi.programming-hero.com/api/level/${level_id}`)
      .then((res) => res.json())
      .then((data) => displayCards(data.data));
}

const displayCards =(words)=> {
    // console.log(words.level);
         removeActiveClass();
         const wordsContainer = document.getElementById("cardContainer") ;
         wordsContainer.innerHTML = "";  
         wordsContainer.classList.add("bg-[#F8F8F8]", "p-5", "rounded-md","grid","grid-cols-3","gap-8"); 
         hideLoader();
         if(Object.keys(words).length==0){
            wordsContainer.classList.remove("grid" ,"grid-cols-3");
            wordsContainer.innerHTML =`
                  <div class="w-[1160px] mx-auto flex flex-col col-span-full gap-3 items-center bg-[#F8F8F8] rounded-lg p-8">
                <img src="./assets/alert-error.png" alt="">
                <p class="hind-siliguri text-sm text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-3xl hind-siliguri font-bold">নেক্সট Lesson এ যান</h2>
              </div>
            `
         }

         let level_id_no = 0;
         for(let word of words){
                // console.log(word);
                level_id_no = word.level;
                const wordcard = document.createElement("div");
                wordcard.innerHTML = `
                    <div class="card bg-white text-black shadow-lg rounded-lg p-4">
                    <div class="card-body items-center text-center">
                    <h2 class="card-title">${word.word}</h2>
                   <p>Meaning/Pronunciation</p>
                   <div>
                     <p class="text-lg">"${word.meaning || "অর্থ নেই"}/${word.pronunciation}"</p>
                  </div>
                  <div class="card-actions justify-end space-x-28 pt-10">
                  <button onclick = "loadModal(${word.id})" class="btn bg-[#1A91FF1A]"><i class="fa-solid fa-circle-info"></i></button>
                  <button onclick = "pronounceWord('${word.word}')" class="btn bg-[#1A91FF1A]"><i class="fa-solid fa-volume-high"></i></button>
    </div>
  </div>
</div>
                `
                wordsContainer.append(wordcard)  ;
         }
         const clickedBtn = document.getElementById(`btn-${level_id_no}`);
         clickedBtn.classList.add("active");
}
function removeActiveClass() {
    const activeButtons = document.getElementsByClassName("active");
    for (let btn of activeButtons) {
      btn.classList.remove("active");
    }
  }




// Loader Functionality
const showLoader = () => {
    document.getElementById("loader").classList.remove("hidden");
    document.getElementById("cardContainer").classList.add("hidden");
  };
  const hideLoader = () => {
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("cardContainer").classList.remove("hidden");
  };

const loadModal =(info_id) => {
    fetch(`https://openapi.programming-hero.com/api/word/${info_id}`)
    .then((res)=> (res.json()))
    .then((data)=>displayModal(data.data));
}
const displayModal = (details) => {
    
    document.getElementById("modal_container").showModal();

    const modalInfo = document.getElementById("modal_info");


    const synonyms = details.synonyms || [];

    const synonymsHTML = synonyms.map((synonym) =>
        `<p class="bg-[#EDF7FF] rounded-lg p-3">${synonym}</p>`
    ).join(""); 
    modalInfo.innerHTML = `
        <h3 class="text-xl poppins font-bold">${details.word} (<i class="fa-solid fa-microphone-lines"></i> :${details.pronunciation})</h1>
        <h4>Meaning</h2>
        <p>${details.meaning || "অর্থ পাওয়া যায়নি"}</p>
        <h3 class="mt-5 text-lg font-bold poppins">Example</h2>
        <p class="mb-4">${details.sentence}</p>
        <p class="font-bold">সমার্থক শব্দ গুলো</p>
        <div class="flex gap-3">
            ${synonymsHTML || ""}
        </div>
    `;
};

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-EN'; // Japanese
    window.speechSynthesis.speak(utterance);
  }

loadLevels();
// displayLevels();
