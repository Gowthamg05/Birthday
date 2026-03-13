const canvas=document.getElementById('fireworksCanvas');
const ctx=canvas.getContext('2d');

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let fireworks=[];
let particles=[];

class Firework{

constructor(x,y){

this.x=x;
this.y=canvas.height;
this.targetY=y;

this.speed=Math.random()*7+5;
this.radius=2;
this.color=`hsl(${Math.random()*360},100%,60%)`;

this.exploded=false;

}

update(){

if(this.y>this.targetY){

this.y-=this.speed;

}

else if(!this.exploded){

this.explode();
this.exploded=true;

}

}

draw(){

ctx.beginPath();
ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

ctx.fillStyle=this.color;
ctx.fill();

}

explode(){

for(let i=0;i<40;i++){

particles.push(new Particle(this.x,this.y,this.color));

}

}

}

class Particle{

constructor(x,y,color){

this.x=x;
this.y=y;

this.radius=Math.random()*2+1;

this.color=color;

this.speedX=Math.random()*8-4;
this.speedY=Math.random()*-8-2;

this.gravity=0.2;

this.alpha=1;
this.decay=0.015;

}

update(){

this.x+=this.speedX;
this.y+=this.speedY;

this.speedY+=this.gravity;

this.alpha-=this.decay;

}

draw(){

ctx.save();

ctx.globalAlpha=this.alpha;

ctx.beginPath();

ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

ctx.fillStyle=this.color;

ctx.fill();

ctx.restore();

}

}

function animateFireworks(){

ctx.fillStyle='rgba(10,10,42,0.2)';
ctx.fillRect(0,0,canvas.width,canvas.height);

if(Math.random()<0.05){

fireworks.push(new Firework(

Math.random()*canvas.width,
Math.random()*canvas.height/2

));

}

fireworks.forEach((f,i)=>{

f.update();
f.draw();

if(f.exploded) fireworks.splice(i,1);

});

particles.forEach((p,i)=>{

p.update();
p.draw();

if(p.alpha<=0) particles.splice(i,1);

});

requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* CONFETTI */

const colors=['#ff4d4d','#4d94ff','#4dff88','#ffb84d','#d24dff'];

function createConfetti(){

const confetti=document.createElement('div');

confetti.className='confetti';

confetti.style.left=Math.random()*window.innerWidth+'px';

confetti.style.backgroundColor=colors[Math.floor(Math.random()*colors.length)];

confetti.style.animation=`fall ${Math.random()*2+3}s linear forwards`;

document.body.appendChild(confetti);

setTimeout(()=>confetti.remove(),5000);

}

setInterval(createConfetti,120);

/* MEMORIES */

const memories=[

`Wish you many more happy returns of the day!

Today is your special day.
So I wanted to create a small surprise just for you.

I don't know whether you will like it or not,
but before wishing you a happy birthday,
I wanted to remember some of the beautiful moments
that we shared together. ❤️`,

`📱 Our Beginning

Everything started with a simple WhatsApp message.

I asked you a small doubt in maths,
something that looked very normal at that time.

But I never expected that small conversation
would slowly turn into a good friendship.

That message was the beginning of
many conversations, laughs, and memories.`,

`📞 Evening Calls

Slowly our chats turned into evening phone calls
after college hours.

Those calls became a part of our daily routine.
We used to talk about college,
about small problems, random jokes,
and sometimes nothing important at all.

But those simple conversations
became some of the happiest moments
of our college life. `,

`🌙 Night Chats

Then came the late night chats.

Messages sent when everyone else was sleeping,
talking about how the day went,
sharing funny things that happened in college,
and sometimes just gossiping for no reason.

Those small late-night conversations
made our friendship even stronger. `,

`🏃 Secret Kalan Shop Trip

One of the funniest memories was
our secret trip to the Kalan shop.

We went there without anyone noticing us.
That small outing felt like a big adventure.

Even today, whenever I pass that place,
it reminds me of that moment
and it always brings a smile to my face.`,

`🏍 Our First Ride

Our first bike ride together
was when we went for the NPTEL exam.

It was a simple ride,
but it was still special.

Sometimes even small journeys
create memories that stay with us
for a very long time.`,

`🍽 First Restaurant

Our first restaurant visit together
was very simple.

There was nothing grand about it,
but it still felt special.

Because good food is always better
when it is shared with good company.`,

`🎬 Amaran Movie

Watching the movie Amaran together
was both exciting and a little terrifying.

We reacted to every scene,
laughed at some moments,
and got scared at others.

It turned into one more fun memory
that we could talk about later.`,

`⛰ Palani Visit

My Palani trip is something
I will always remember.

Some journeys are not just about the place,
they are about the people
who are part of those moments.

That visit became one of those memories
that will stay in my mind for a long time.`,

`🌆 Chennai Visit

After you moved to Chennai for work,
many months passed before we met again.

When I finally saw you,
you looked more mature,
more confident,
and more independent.

We went to Marina Mall together
and watched Lokah.

For a few hours,
it felt like time had paused,
and everything was just simple again.`,

`Life moves forward
and people go in different directions,
but some friendships stay special
no matter how much time passes.

Thank you for all the memories,
the laughs,
and the moments we shared.

Happy Birthday Kutty Panni ❤️`


];

let memoryIndex=0;
let typing=false;

const letter=document.getElementById("letter");
const message=document.getElementById("message");
const btn=document.getElementById("nextBtn");

/* TYPING EFFECT */

function typeWriter(text){

message.textContent="";
let i=0;

typing=true;

function typingEffect(){

if(i<text.length){

message.textContent+=text.charAt(i);
i++;

setTimeout(typingEffect,35);

}

else{

typing=false;

}

}

typingEffect();

}

function showMemory(){

typeWriter(memories[memoryIndex]);

}

function startMemories(){

letter.style.display="block";
showMemory();

}

btn.addEventListener("click",()=>{

if(typing) return;

memoryIndex++;

if(memoryIndex<memories.length){

showMemory();

}

else{

btn.innerText="See Our Favorite Songs 🎵";

btn.onclick=()=>{

window.location.href="fourthpage.html";

};

}

});

setTimeout(startMemories,3000);

window.addEventListener('resize',()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});