//target all elements to save to constants
const page1btn=document.querySelector("#page1btn");
const page2btn=document.querySelector("#page2btn");
const buildbtn = document.querySelector("#buildbtn");
const page4btn = document.querySelector("#page4btn");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav ul");

const snapSound = new Audio("audio/snap.mp3");//audio from this guy "click" https://pixabay.com/users/u_u4pf5h7zip-50459877/

menuButton.addEventListener("click", () => {
    menu.classList.toggle("active");
    console.log(menu.classList);
});

const head = document.querySelector("#head");
const torso = document.querySelector("#torso");
const waist = document.querySelector("#waist");
const armR = document.querySelector("#armR");
const armL = document.querySelector("#armL");
const legR = document.querySelector("#legR");
const legL = document.querySelector("#legL");


const upperbody = document.querySelector("#upperb");
const lowerbody = document.querySelector("#lowerb");

//assembly
let headPlaced = false;
let torsoPlaced = false;
let armRPlaced = false;
let armLPlaced = false;
let waistPlaced = false;
let legLPlaced = false;
let legRPlaced = false;
let weaponPlaced = false;

let upperbPlaced = false;
let lowerbPlaced = false;

var allpages=document.querySelectorAll(".page");
//select all subtopic pages
function hideall(){ //function to hide all pages
for(let onepage of allpages){ //go through all subtopic pages
onepage.style.display="none"; //hide it
}
}
function show(pgno){ //function to show selected page no
hideall();
//select the page based on the parameter passed in
let onepage=document.querySelector("#page"+pgno);
onepage.style.display="block"; //show the page
}
/*Listen for clicks on the buttons, assign anonymous
eventhandler functions to call show function*/
page1btn.addEventListener("click", function () {
show(1);
});
page2btn.addEventListener("click", function () {
show(2);
});
buildbtn.addEventListener("click", function () {
show(3);
resetGame();
});
page4btn.addEventListener("click", function () {
show(4);
});
hideall();
// Correct answers for each question.
// The key matches the radio button's name attribute.

head.addEventListener("click", function () {
head.classList.add("headMove");
headPlaced = true;
console.log("head placed:", headPlaced);
});

armR.addEventListener("click", function () {
armR.classList.add("armRMove");
armRPlaced = true;
console.log("right arm placed:", armRPlaced);
});

armL.addEventListener("click", function () {
armL.classList.add("armLMove");
armLPlaced = true;
console.log("left arm placed:", armLPlaced);
});

torso.addEventListener("click", function () {

armL.classList.add("armLMove");
armLPlaced = true;
console.log("left arm placed:", armLPlaced);

armR.classList.add("armRMove");
armRPlaced = true;
console.log("right arm placed:", armRPlaced);

head.classList.add("headMove");
headPlaced = true;
console.log("head placed:", headPlaced);

setTimeout(function () {
        torsoPlaced = true;
        console.log("torso placed:", torsoPlaced);
		snapSound.currentTime = 0;
        snapSound.play();
		updateTorso();
    }, 1000); //so itll wait lmao
});

waist.addEventListener("click", function () {
legL.classList.add("legMove");
legLPlaced = true;
console.log("left leg placed:", legLPlaced);

legR.classList.add("legMove");
legRPlaced = true;
console.log("right leg placed:", legRPlaced);

setTimeout(function () {
        waistPlaced = true;
        console.log("waist placed:", waistPlaced);
		snapSound.currentTime = 0;
        snapSound.play();
		updateWaist();
    }, 1000); //so itll wait lmao
});

legL.addEventListener("click", function () {
legL.classList.add("legMove");
legLPlaced = true;
console.log("left leg placed:", legLPlaced);
});

legR.addEventListener("click", function () {
legR.classList.add("legMove");
legRPlaced = true;
console.log("right leg placed:", legRPlaced);

});

upperb.addEventListener("click", function () {
lowerb.classList.add("lowerbMove");
lowerbPlaced = true;
console.log("lower body placed:", lowerbPlaced);

weapon.classList.add("weaponMove");
weaponPlaced = true;
console.log("weapon placed:", weaponPlaced);

setTimeout(function () {
        upperbPlaced = true;
        console.log("upper body placed placed:", upperbPlaced);
		snapSound.currentTime = 0;
        snapSound.play();
		updateComplete();
    }, 1000); //so itll wait lmao

});

lowerb.addEventListener("click", function () {
lowerb.classList.add("lowerbMove");
lowerbPlaced = true;
console.log("lower body placed:", lowerbPlaced);

weapon.classList.add("weaponMove");
weaponPlaced = true;
console.log("weapon placed:", weaponPlaced);

setTimeout(function () {
        upperbPlaced = true;
        console.log("upper body placed placed:", upperbPlaced);
		snapSound.currentTime = 0;
        snapSound.play();
		updateComplete();
    }, 1000); //so itll wait lmao

});



function updateComplete() {
	if (upperbPlaced) {
     	lowerb.style.display = "none";
		upperb.style.display = "none";
		weapon.style.display = "none";
		complete.style.display = "block";
 }
}

function updateTorso() {
	if (torsoPlaced) {
		armL.style.display = "none";
		armR.style.display = "none";
		head.style.display = "none";
		torso.style.display = "none";
		upperb.style.display = "block";
 }
}

function updateWaist() {
	if (waistPlaced) {
		waist.style.display = "none";
		legL.style.display = "none";
		legR.style.display = "none";
		lowerb.style.display = "block";
 }
}
function resetGame() {
    // Remove animation classes
    head.classList.remove("headMove");
    armR.classList.remove("armRMove");
    armL.classList.remove("armLMove");
    legR.classList.remove("legMove");
    legL.classList.remove("legMove");
    waist.classList.remove("waistMove");
    lowerb.classList.remove("lowerbMove");
    upperb.classList.remove("upperbMove");
    weapon.classList.remove("weaponMove");

    // Show all pieces again
    head.style.display = "block";
    torso.style.display = "block";
    armR.style.display = "block";
    armL.style.display = "block";
    waist.style.display = "block";
    legR.style.display = "block";
    legL.style.display = "block";
    upperb.style.display = "none";
    lowerb.style.display = "none";
    weapon.style.display = "block";
    complete.style.display = "none";

    // Reset placement variables
    headPlaced = false;
    torsoPlaced = false;
    armRPlaced = false;
    armLPlaced = false;
    waistPlaced = false;
    legLPlaced = false;
    legRPlaced = false;
    weaponPlaced = false;
    upperbPlaced = false;
    lowerbPlaced = false;

    console.log("Game reset");
}


const menuItemsList=document.querySelector("nav ul");
function toggleMenus(){ /*open and close menu*/
//if menuItemsList dont have the class "menuShow", add it, else remove it
menuItemsList.classList.toggle("menuShow");
//if menu is showing (has the class “menuShow”)

}
//this might be usable for the uh building minigame
//const piece1 = document.querySelector("#piece1");
//const piece2 = document.querySelector("#piece2");

//piece1.addEventListener("click", function () {

    // Move piece1 to join piece2
 //   piece1.style.left = "200px";
 //   piece1.style.top = "100px";

//});

const answers = {
    q1: "tomino",
    q2: "1979"
};

// Get the form and score display
const form = document.getElementById("quizForm");
const scoreBox = document.getElementById("scorebox");

// When the user submits the quiz
form.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get the selected answers from the form
    const formData = new FormData(form);

    // Start the score at 0
    let score = 0;

    // Check Question 1
    if (formData.get("q1") === answers.q1) {
        score++;
    }

    // Check Question 2
    if (formData.get("q2") === answers.q2) {
        score++;
    }

    // Display the score
    scoreBox.textContent = `You scored ${score} out of 2`;
});
