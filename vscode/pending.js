



let input = "100 years old man";
let age = parseInt(input);

console.log(age);
console.log(typeof age);


//
function greet(){
  console.log("welcome to javascript");
}
greet();

function greet(name){
  console.log("Hello " + name );
}
greet("KEHINDE");
greet("TAIWO");

function introduce(name, age){
  console.log("My name is " + name + " and i'm " + age + "years old");
}
introduce("HUSSAIN", 23)


let musicians = ["asake", "davido", "olamide"];
console.log(musicians [0]);
console.log(musicians [1]);
console.log(musicians [2]);

musicians.push("kizz daniel");
musicians[0] = "zinoleesky";
console.log(JSON.stringify(musicians));




let artist = ["zinoleesky", "asake", "olamide"];

for(let i = 0; i < artist.length; i++ ){
   console.log(artist[i]);
}


let food = ["rice", "beans", "yam", "spaghetti"];

for( i = 0; i < food.length; i++){
  console.log(food[i]);
}



let phone = ["iphone", "tecno", "itel", "infinix"];

phone.forEach(function(name){
  console.log(name);
});



let singer = {
  name: "zinoleeskly",
  age: 27,
  country: "nigeria"
}
console.log(singer.name);
console.log(singer.age);
console.log(singer.country);

let person = {
  name: "zinoleesky",
  genre: "afrobeat",
   greet: function(){
    console.log("my name is " + this.name + "and i sing " + this.genre);
   }
}
person.greet();

const mark= function(name){
  console.log("hello," + name);
};

mark("TAIWO");

let word = (name) => {
  console.log("Hello," + name);
};

word("eniola");


function changeText(){
  document.getElementById("parent").innerText = "i love my mom";
}
function changeColor(){
  document.getElementById("title").style.color = "red";

}

function changeSize(){
  document.getElementById("text").style.fontSize ="70px"
}
function changeTogether(){
 let title = document.getElementById("texting");
 title.innerText = "new text";
 title.style.color = "green";
 title.style.fontSize = "30px";

}


for(i = 0; i < 5; i ++){
  console.log("number:" + i);
}

let score = 12;

if(score>=45){
  console.log("passed");
}else{
  console.log("failed");
}

////////

let scores = 90;

if(scores >= 90){
  console.log("Excellent");
}else if (scores >= 70){
  console.log("great job");
}else if (score >= 50){
  console.log("passed")
}else{
  console.log("failed")
}

//////////

let temperature = 10;

if(temperature >= 30){
  console.log("hot");
}else if(temperature >= 20){
  console.log("warm");
}else if(temperature >= 10){
  console.log("cold");
}

////////

let market = "odo-ori";

switch (market){
  case "oluwo-market":
    console.log("first market");
    break;
  case "new-garrage":
    console.log("second market");
    break;
  case "oja-ale":
    console.log("third market");
    break;
  case "odo-ori":
    console.log("fourth market");
    break;
    default:
}

/////////

let child = "taiwo";

switch (child){
  case "sodiq":
    console.log("first born");
    break;
  case "taiwo":
    console.log("second born");
    break;
  case "kehinde":
    console.log("third born");
    break;
  case "eniola":
    console.log("last born");
    break;
    default:
}

//////////

let tripplet = [
  {name: "kehinde", age:23},
  {name: "taiwo", age:23},
  {name: "idowu", age: 15}
];

tripplet.forEach(function(person){
  console.log(person.name + " is " + person.age + " years old ");
});

////////

let book = [
  {title: "the prodigal son", author: "chinua achebe", year: 1958},
 
];

book.forEach(function(name){
   console.log(" The book "+ name.title + " was written by " + name.author + " in "  + name.year)
});


//////////

let numbers = [1,2,3];

let doubled = numbers.map(function(num){
  return num * 2;
});
  console.log(doubled);

  ////////

  let colors = ["red","green","white"];
  let cleaner = colors.filter(function(remove){
         return remove == "white";
  });
  console.log(cleaner);


