//let userName = "kenewizzy";
//let age = 20;
//let level = "hnd1";
//let isStudent = true;

//document.getElementById("p1").textContent = userName;
//document.getElementById("p2").textContent = age;
//document.getElementById("p3").textContent = level;
//document.getElementById("p4").textContent = isStudent;



 //let students = 30;
 //students = students + 1;
 //students = students - 10;
 //students -= students - 10;
 //console.log(students);



 //let people = [
    //{name:"toheeb", department:"computer-science", age: 20},
    //{name:"kehinde", department:"computer-science", age: 20 },
    //{name:"faozan", department:"computer-science", age: 20},
 //]
 //people.forEach(function(person){
   // console.log(person.name + " is a ", person.department + " student ");
 //})



  //let students = ["Kehinde","Toheeb","Faozan","Ayomide","Akeem"];
    //students.forEach(function(person){
  //    console.log(person)
    // })


  const display = document.getElementById("display");
  const change = document.getElementById("change");

  change.addEventListener("input",function(){
      display.textContent = "" + change.value;
  })