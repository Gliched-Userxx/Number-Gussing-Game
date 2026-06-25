let number;

function Start(){
let min = parseInt(document.getElementById("min").value);
let max = parseInt(document.getElementById("max").value);

if(document.getElementById("min").value === "" || document.getElementById("max").value === ""){
document.getElementById("result").innerHTML = "Invalid Input, Please enter a number";
return;
}

number = (Math.floor(Math.random()*(max-min+1))+min);

document.getElementById("result").innerHTML = "Game Started, Guess the number";
}

function Check(){
let guess = parseInt(document.getElementById("guess").value);
if(guess == number){
document.getElementById("result").innerHTML = `Correct! Number was ${number}`;
document.getElementById("min").value = "";
document.getElementById("max").value = "";
}
else if(isNaN(guess) || guess < parseInt(document.getElementById("min").value) || guess > parseInt(document.getElementById("max").value)){
document.getElementById("result").innerHTML = "Invalid Input, Please enter a number within the range";
}
else if(guess > number){
document.getElementById("result").innerHTML = `Lower than ${guess}, Try Again`;
}
else{
document.getElementById("result").innerHTML = `Greater than ${guess}, Try Again`;
}
document.getElementById("guess").value = "";
}
