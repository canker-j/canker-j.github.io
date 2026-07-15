const aField = document.querySelector("#aField");
const bField = document.querySelector("#bField");
const sumBox = document.querySelector("#eqn-box");
const sumButton = document.querySelector("#sum");
sumButton.addEventListener("click", doSum);

const difBox = document.querySelector("#eqn-box");
const difButton = document.querySelector("#dif");
difButton.addEventListener("click", doDif);

const proBox = document.querySelector("#eqn-box");
const proButton = document.querySelector("#pro");
proButton.addEventListener("click", doMul);

const divBox = document.querySelector("#eqn-box");
const divButton = document.querySelector("#div");
divButton.addEventListener("click", doDiv);

const remBox = document.querySelector("#eqn-box");
const remButton = document.querySelector("#rem");
remButton.addEventListener("click", doRem);

const triBox = document.querySelector("#eqn-box");
const triButton = document.querySelector("#tri");
triButton.addEventListener("click", doTri);

function doTri() {
//.value is property to get data from input element
//parseInt to convert into number
let a = parseInt(aField.value);
let b = parseInt(bField.value);
let trian = parseFloat(0.5);
let tri = trian*a*b;
sumBox.innerHTML = "Area of Tri of "+a+" Base and "+b+" Height is " + tri +".";
}

function doRem() {
//.value is property to get data from input element
//parseInt to convert into number
let a = parseInt(aField.value);
let b = parseInt(bField.value);
let rem = a%b;
sumBox.innerHTML = "Rem of "+a+" and "+b+" is " + rem +".";
}

function doDiv() {
//.value is property to get data from input element
//parseInt to convert into number
let a = parseInt(aField.value);
let b = parseInt(bField.value);
let div = a/b;
sumBox.innerHTML = "Div of "+a+" and "+b+" is " + div +".";
}

function doMul() {
//.value is property to get data from input element
//parseInt to convert into number
let a = parseInt(aField.value);
let b = parseInt(bField.value);
let pro = a*b;
sumBox.innerHTML = "Prod of "+a+" and "+b+" is " + pro +".";
}

function doDif() {
//.value is property to get data from input element
//parseInt to convert into number
let a = parseInt(aField.value);
let b = parseInt(bField.value);
let dif = a-b;
sumBox.innerHTML = "Diff of "+a+" and "+b+" is " + dif +".";
}

function doSum() {
//.value is property to get data from input element
//parseInt to convert into number
let a = parseInt(aField.value);
let b = parseInt(bField.value);
let sum = a+b;
sumBox.innerHTML = "Sum of "+a+" and "+b+" is " + sum +".";
}
