// Put your pictures in the images folder. Change the order here if needed.
const pics = [
  "images/doctor.png.png",
  "images/astronaut.png.png",
  "images/dactor.png.png",
  "images/flag.png.png",
  "images/goggles.png.png"
];

const intro    = document.getElementById("intro");
const introImg = document.getElementById("introImg");
const stage    = document.getElementById("stage");
const circle   = document.getElementById("circle");
const slotImg  = document.getElementById("slotImg");

const wait = ms => new Promise(r => setTimeout(r, ms));

async function play() {
  stage.classList.remove("on");
  intro.classList.remove("off");
  circle.classList.remove("show");
  await wait(600);

  // Page 1: pictures one after another on the plain navy page
  for (const src of pics) {
    introImg.src = src;
    introImg.className = "in";
    await wait(1900);
    introImg.className = "out";
    await wait(500);
  }

  // Page 2: banner appears
  intro.classList.add("off");
  stage.classList.add("on");
  await wait(1700);

  // One picture at a time in the middle, the next appears right after
  for (let i = 0; i < pics.length; i++) {
    slotImg.src = pics[i];
    circle.classList.add("show");
    await wait(1400);
    if (i < pics.length - 1) {
      circle.classList.remove("show");
      await wait(250);
    }
  }
}

stage.addEventListener("click", play);  // click the banner to replay
play();