const card1= document.getElementById("project-cards1");
const card2 = document.getElementById("project-cards2");
const card3 = document.getElementById("project-cards3");
const card4 = document.getElementById("project-cards4");
const card5 = document.getElementById("project-cards5");
const github = document.getElementById("githubimage");
const linkedin = document.getElementById("linkedinimage");


if (card1){
    card1.addEventListener("click",()=>{
    window.open("https://gautam55.itch.io/nuclearavoid", "_blank", "noopener,noreferrer")
});
} 

if (card2){
    card2.addEventListener("click",()=>{
    window.open("https://studytool-website.vercel.app/", "_blank", "noopener,noreferrer")
});
} 

if (card3){
    card3.addEventListener("click",()=>{
    window.open("https://incog-c7772.web.app/", "_blank", "noopener,noreferrer")
});
} 

if (card4){
    card4.addEventListener("click",()=>{
    window.open("https://github.com/gautambatheja55-pixel/Hackpad", "_blank", "noopener,noreferrer")
});
} 

if (card5){
    card5.addEventListener("click",()=>{
        window.open("https://github.com/gautambatheja55-pixel/SewTheImage","_blank","noopener,noreferrer")
    })
}

if (github){
    github.addEventListener("click",()=>{
        window.open("https://github.com/gautambatheja55-pixel", "_blank","noopener,noreferrer")
    });
}


if (linkedin){
    linkedin.addEventListener("click",()=>{
        window.open("https://www.linkedin.com/in/gautam-batheja-96050b430/","_blank","noopener,noreferrer")
    } )
}