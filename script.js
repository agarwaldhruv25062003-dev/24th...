let password=prompt("Enter Secret Password");

if(password!="herbirthday")
{
document.body.innerHTML="<h1>Access Denied</h1>";
}
function enterWebsite() {

    document.getElementById("content").classList.remove("hidden");

    document.getElementById("bgMusic").play();

}

function showFinalMessage(){

document.getElementById("finalMessage").classList.remove("hidden");

}

let birthday=new Date("June 14, 2026 00:00:00");

function updateCountdown(){

let now=new Date();

let diff=birthday-now;

let days=Math.floor(diff/(1000*60*60*24));

document.getElementById("countdown").innerHTML=
days+" days ";

}

setInterval(updateCountdown,1000);

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.innerHTML="💛";

heart.classList.add("heart");

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=
(5+Math.random()*5)+"s";

document.body.appendChild(heart);

}