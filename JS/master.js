//To Switch Color in the WebSite
let mainColor = localStorage.getItem('color_option');
if(mainColor !== null){
    document.documentElement.style.setProperty('--min-color',mainColor); 
    document.querySelectorAll(".color-list li").forEach(element=>{
        element.classList.remove('active');
        //Add active to element in localStroage
        if(element.dataset.color === mainColor){
            element.classList.add("active");
        }
    });
}
//Add SPin for setting box
document.querySelector(".toggle-setting").onclick = function(){
    document.querySelector(".fa-gear").classList.toggle("fa-spin");
    document.querySelector(".setting-box").classList.toggle("open");
};
//Switch Color in localStroage
let colorLi = document.querySelectorAll(".color-list li");
colorLi.forEach((li)=>{
    li.addEventListener("click",(e)=>{
        document.documentElement.style.setProperty('--min-color',e.target.dataset.color);
        //set for the color in LocalStroage
        localStorage.setItem('color_option',e.target.dataset.color);
        //Function to Remove and  active from element
        handleActive(e);
    });
});  
let backgroundOption = true;
let backgroundInterval;
//Check for Random Background in localStroage
let backgroundLocalitem = localStorage.getItem("background_chosse");
if(backgroundLocalitem !== null){
     //Remove active class from all span
     document.querySelectorAll(".random-background span").forEach(element =>{
        element.classList.remove("active");
    });
    if(backgroundLocalitem === 'true'){
        backgroundOption = true;
        document.querySelector(".random-background .yes").classList.add("active");
    }else{
        backgroundOption = false;
        document.querySelector(".random-background .no").classList.add("active");
    }
}
//Switch randomelement background
let randomBackElment = document.querySelectorAll(".random-background span");
randomBackElment.forEach(element=>{
    element.addEventListener("click",(e)=>{
        handleActive(e);
        if(e.target.dataset.background === 'yes'){
            backgroundOption = true;
            randomizeBackground();
            localStorage.setItem("background_chosse",true);
        }else{
            backgroundOption = false;
            clearInterval(backgroundInterval);
            localStorage.setItem("background_chosse",false);
        }})    
    }); 
//End Setting Box
//select landing page
let pageLanding = document.querySelector(".landing-page");
//get arrayof images
let arrayImags = ["01.png","02.png","03.png","04.png","05.png"];
//set background image
// Switche Randomize Background image
function randomizeBackground(){
    if(backgroundOption === true){
        backgroundInterval= setInterval(()=>{
            //Set for random number
            let randomNumber = Math.floor(Math.random() *arrayImags.length);
            //change background
            pageLanding.style.backgroundImage ='url("Images/' + arrayImags[randomNumber] + '")';
        
        },1000);
    }
}
randomizeBackground();
//our skills
//select allSkills (main div)
let ourSkills = document.querySelector(".skills");
window.onscroll = function(){
    // select offsetTop of skills
    let skillsoffSetTOp = ourSkills.offsetTop;
    // select skills outer height
    let skillsoutHeight = ourSkills.offsetHeight;
    //Window Height
    let windowHeight = this.innerHeight;
    //window Scroll Top
    let windowScrollTop = this.scrollY;
    if(windowScrollTop > (skillsoffSetTOp + skillsoutHeight - windowHeight)){
        //Get allSkills
        let allSkills = document.querySelectorAll(".skills-box .skills-progress span");
        allSkills.forEach(skill =>{
            skill.style.width = skill.dataset.progress;
        });    
    }
};
//Create popup With image
let ourGallery = document.querySelectorAll(".gallery img");
ourGallery.forEach(img=>{
    img.addEventListener("click",(e)=>{
        //Create overly element
        let overlay = document.createElement("div");
        overlay.className = "popup-overlay";
        document.body.appendChild(overlay);
        //Create popup box
        let popupBox = document.createElement("div");
        popupBox.className ="popup-box";
        // Create heading for image
        if(img.alt !== null){
            let imgHeading = document.createElement("h3");
            let imgText = document.createTextNode(img.alt);
            imgHeading.appendChild(imgText);
            popupBox.appendChild(imgHeading);
        }
        let popupImage = document.createElement('img');
        popupImage.src = img.src;
        //add image in popup box
        popupBox.appendChild(popupImage);
        document.body.appendChild(popupBox);
        //Create close Button
        let closeButton = document.createElement("span");
        let closeButtonText = document.createTextNode("X");
        closeButton.appendChild(closeButtonText);
        popupBox.appendChild(closeButton);
        //add className for closeButton
        closeButton.className = 'close-button';
        
        
    });
})
//Access for closeButton
document.addEventListener("click",function (e){
    if(e.target.className == 'close-button'){
        //Remove Current popup
        e.target.parentNode.remove();
        //Remove oveerlay
        document.querySelector(".popup-overlay").remove();//jQuery
    }
});
//Access for bulltes
let allBulltes = document.querySelectorAll(".nav-bulltes .bulltes");
//Select Links
let allLinks = document.querySelectorAll(".links a");
//This Function To handle scrolle
function scrollToSomeWhere(element){
    element.forEach(ele =>{
        ele.addEventListener("click",(e)=>{
            //This Line from web api
            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior:"smooth"
            });
        });
    });
}
scrollToSomeWhere(allBulltes);
scrollToSomeWhere(allLinks);
//Function to Handle Active state
function handleActive(ev){
   ev.target.parentElement.querySelectorAll(".active").forEach(element=>{
    element.classList.remove("active");
   });
   ev.target.classList.add("active");
}
//Show and hide Bulltes
let bulltesSpan = document.querySelectorAll(".bulltes-span span");
let bulltesContainer = document.querySelector(".nav-bulltes");
//add bulltes show and hide in local
let bulltesLocalItem = localStorage.getItem("bulltes_option");
if(bulltesLocalItem !== null){
    bulltesSpan.forEach(span=>{
        span.classList.remove("active");
    });
    if(bulltesLocalItem === "block"){
        bulltesContainer.style.display = 'block';
        document.querySelector(".bulltes-span .yes").classList.add("active");
    }else{
        bulltesContainer.style.display = 'none';
        document.querySelector(".bulltes-span .no").classList.add("active");
    }
}
bulltesSpan.forEach(span=>{
    span.addEventListener("click",e=>{
        handleActive(e);
        if(e.target.dataset.display === 'block'){
            bulltesContainer.style.display = 'block';
            localStorage.setItem("bulltes_option","block");
        }else{
            bulltesContainer.style.display = 'none';
            localStorage.setItem("bulltes_option","none");
        }   
    });
});
//Function to reset options and reloade of website
document.querySelector(".setting-box .reset-options").onclick = function(){
    //clear all value in local stroage
    localStorage.clear();
    window.location.reload();
};
//Toggle menu
let toggleButton = document.querySelector(".toggle-menu");
let theLinks = document.querySelector(".links");
toggleButton.onclick = function(e){
    e.stopPropagation();
    this.classList.toggle('menu-active');
    theLinks.classList.toggle("open");
}
document.addEventListener("click",(e)=>{
    if(e.target !== toggleButton&& e.target !== theLinks){
        if(theLinks.classList.contains("open")){
            toggleButton.classList.remove('menu-active');
            theLinks.classList.remove("open");
        }
    }
});
//Stop propagation for links
theLinks.onclick = function(e){
    e.stopPropagation();
}
