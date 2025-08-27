document.querySelector("h1").style.color = "blue";
//-----------------------------



let fname = "Hussein ";
let lname="Wael"
let Gpa = 2.9;
//-------------------

function  YourResult (fname,lname ,Gpa){
    console.log("Hello " +fname +" "+ lname+ " your gpa is "+ Gpa)
}

YourResult("Hussein" , "Wael", 2.9);
 
//--------------------------------------

if(Gpa >= 3){

console.log("You succeeded in the exam")
    
}else if(Gpa < 3){
    console.log("You faild in the exam")

}
