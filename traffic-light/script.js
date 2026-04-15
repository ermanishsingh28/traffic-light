
let stopp = document.querySelector("#stopButton")
let slow = document.querySelector("#slowButton")
let go = document.querySelector("#goButton")

let stoplight = document.querySelector("#stopLight")
let slowlight = document.querySelector("#slowLight")
let golight = document.querySelector("#goLight")

let value=1

stopp.addEventListener("click" ,function(){
  if(value==1){
    golight.style.backgroundColor = "";
    slowlight.style.backgroundColor = "";
stoplight.style.backgroundColor="red"
console.log("red light on")

  }
  
});


slow.addEventListener("click", function() {
  if (value == 1) {
    golight.style.backgroundColor = "";
stoplight.style.backgroundColor="";
golight.style.backgroundColor = "";
    slowlight.style.backgroundColor = "yellow";
    console.log("yellow light on");
  }
});

go.addEventListener("click", function() {
  if (value == 1) {
stoplight.style.backgroundColor="";
    slowlight.style.backgroundColor = "";
    golight.style.backgroundColor = "green";
    console.log("green light on");
  }
});






































// let code=0
// if(code==0){
// if(stop=="red"){
//   code=1
//   console.log("Stop! Traffic is Red");

// }
// }
// if(code==0){
// if(colors=="green"){
//   code=1
//   console.log("Go Solow! Traffic is Green");
// }
// }
// if(code==0){
// if(colors=="yellow"){
//   code=1
//   console.log("Go Away! Traffic Is Yellow");
// }
// }
// if(code==0){
//   console.log("traffic is broken");

  
// }