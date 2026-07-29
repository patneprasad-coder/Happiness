const notes = [

"You are stronger than today's stress ❤️",
"Drink some water 😊",
"One task at a time 🌸",
"You deserve a coffee break ☕",
"You've got this 💪",
"Smile 😊",
"Everything will be okay ❤️",
"Take a deep breath 🌷",
"You matter 🌼",
"Tomorrow will be better 🌞",

"Don't forget to breathe. 🌸",
"You've survived every difficult day so far. ❤️",
"Be proud of yourself today. 💛",
"Even superheroes need breaks. 🦸‍♀️",
"Rest is productive too. 🌿",
"Your effort is enough. 🌼",
"You don't have to be perfect. ❤️",
"Slow progress is still progress. 🌸",
"Take one step at a time. 👣",
"You are doing amazing. 💖",

"Coffee first, stress later. ☕",
"Meetings could've been emails. 😂",
"Excel isn't stronger than you. 💻",
"You're officially allowed to smile. 😊",
"Productivity level: Loading... ⏳",
"Your keyboard is proud of you. ⌨️",
"Today's mission: Survive. 😄",
"Deadline is temporary. Peace is forever. 🌸",
"Your inbox can wait two minutes. 📧",
"Don't let work steal your smile. ❤️",

"Stretch your shoulders. 💪",
"Relax your jaw. 🌷",
"Sit back for ten seconds. 🌼",
"Blink slowly. 👀",
"Take three deep breaths. 🌸",
"Look outside for a moment. 🌤️",
"Stand up and stretch. 🌿",
"Smile at yourself. 😊",
"You deserve kindness. ❤️",
"Take care of yourself today. 💛",

"You make ordinary days brighter. 🌞",
"Someone hopes you smile today. 😊",
"You're appreciated more than you know. ❤️",
"Small victories matter. 🌸",
"Be gentle with yourself. 🌼",
"Everything doesn't need to be finished today. 💛",
"You are enough. ❤️",
"You deserve peaceful evenings. 🌙",
"Believe in yourself. 🌷",
"You've got a beautiful heart. 💖",

"Keep shining. ✨",
"One more deep breath. 🌿",
"You're stronger than you think. 💪",
"Be proud of today's effort. ❤️",
"Kindness starts with yourself. 🌸",
"You inspire people around you. 🌼",
"Don't skip lunch today. 🍱",
"Hydration check! 💧",
"Your smile is your superpower. 😊",
"You've come this far. Keep going. 💖",

"Life is bigger than today's workload. 🌎",
"The best is yet to come. 🌈",
"Tomorrow is another opportunity. 🌞",
"Take a little break. ☕",
"Everything will fall into place. 🌸",
"You deserve happiness. ❤️",
"Take it easy today. 🌿",
"You've earned some rest. 😌",
"Smile... just because. 😊",
"You're doing your best. 💛",

"The world needs your smile. 🌼",
"You're not alone. ❤️",
"Good things take time. 🌸",
"You are valuable. 💖",
"Take care of your heart. 💕",
"Don't be too hard on yourself. 🌷",
"Everything passes with time. ⏳",
"You deserve calm moments. 🌿",
"Today will become a memory. 🌞",
"You've got this, always. 💪",

"Here's a virtual hug. 🤗",
"Someone believes in you. ❤️",
"Close your eyes for five seconds. 🌸",
"You are someone's reason to smile. 😊",
"Good job today. 🌼",
"Don't forget how amazing you are. 💖",
"You deserve peace of mind. 🌿",
"Little by little, everything gets better. 🌈",
"Keep your head high. 👑",
"The hardest days make the strongest hearts. ❤️",

"You're incredible. 🌟",
"You deserve all the happiness in the world. 💕",
"Take a deep breath and smile. 😊",
"Everything will be okay in the end. 🌸",
"One smile can change your day. ❤️",
"Thank you for being you. 💖",
"Never stop believing in yourself. 🌼",
"May tomorrow bring you peace. 🌙",
"You are loved more than you know. ❤️",
"Have faith in yourself. 🌷"

];

const jar = document.getElementById("jar");

const button = document.getElementById("pick");

const paper=document.getElementById("paper");
const noteText=document.getElementById("noteText");
let opened = 0;

const counter = document.getElementById("counter");
const music=document.getElementById("music");
const musicBtn=document.getElementById("musicBtn");
function openNote() {
    if (music.paused) {
    music.play();
}

    jar.classList.add("shake");

    // Hide the paper before showing a new note
    paper.classList.remove("show");

    setTimeout(() => {

        jar.classList.remove("shake");

        const random = Math.floor(Math.random() * notes.length);

        noteText.innerHTML = notes[random];

        paper.classList.add("show");

        opened++;

        counter.innerHTML =
            "❤️ Happiness Collected<br>" + opened + " / 100";

    }, 700);

}
const sparkleContainer = document.getElementById("sparkles");

for(let i=0;i<12;i++){

const star=document.createElement("div");

star.className="sparkle";

star.innerHTML="✨";

star.style.left=Math.random()*250+"px";

star.style.top=Math.random()*200+"px";

sparkleContainer.appendChild(star);

setTimeout(()=>{

star.remove();

},1500);

}

button.onclick=openNote;

jar.onclick=openNote;
const hearts=document.getElementById("hearts");

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(4+Math.random()*4)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

},400);

musicBtn.onclick=()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="🔊";

}else{

music.pause();

musicBtn.innerHTML="🎵";

}

};