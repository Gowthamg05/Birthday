const songs = [

{
title:"At first you liked this song ❤️",
link:"https://open.spotify.com/track/4cvS3XEMGcDwRIf5UVSTYU?si=GHRlvjf8Sv-U3hO61ZL55g"
},

{
title:"You lastly dedicated to me ❤️",
link:"https://open.spotify.com/track/4pvJRYVfnIhG120GB8nWpp?si=7_-ea6wWR8KM8cSRpqIm1w"
}

];

let index = 0;

const qr = document.getElementById("qrCode");
const title = document.getElementById("songTitle");
const btn = document.getElementById("nextSong");

function loadSong(){

title.textContent = songs[index].title;

qr.style.opacity = 0;

setTimeout(()=>{

qr.src =
"https://api.qrserver.com/v1/create-qr-code/?size=250x250&data="
+ encodeURIComponent(songs[index].link);

qr.style.opacity = 1;

},200);

}

loadSong();

btn.addEventListener("click",function(){

if(index < songs.length - 1){

index++;
loadSong();

}else{

btn.innerText = "End of Our Songs ❤️";

/* WAIT 2 SECONDS THEN GO TO FINAL PAGE */

setTimeout(function(){

window.location.href = "lastpage.html";

},2000);

}

});