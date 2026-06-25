//this is a comment 
/**
 * This is also a comment(multi-line comment)
 */

//re-assignment, re-declaration,
//  scope ,must be initiatized
// let , const and var(declaring variables in 35)

var student="Colleeen";
student="Lenora"; //re-assignment

//printing the value of student on the console
console.log('var:' , student);

let course="HTML";
course="JavaScript"; //re-assignment(yes)
console.log('let:' , course);

//permanent 
const university="Strathmore University";
//university="USIU"; //re-assignmed(no)
console.log('const:' , university);

//Re-declaration
var student="Leen"; 
console.log('var:' , student);

//let course="rust programming"; 
console.log('let:' , course);

//const university="UoN";
console.log('const:' , university);
//block -in between curly braces {}

if(true){
    var age=20;
    let grade="A";
    const subject="Chemistry";
      
    console.log('-----inside block-----');
    console.log('var:' , age);
    console.log('let:' , grade);
    console.log('const:' , subject);
}
 
console.log('-----outside block-----');
console.log('var:' , age); 
//console.log('let:' , grade); 
//console.log('const:' , subject);

/**functions */
//no types(loosely typed)

//single responsibility
//1.  definited function

/**
 * a functionthat documents the area of a rectangle
 * @param number width
 * @param number height
 * @returns number
 */
function calculateArea(width, height){
    let area=0
    // someone has provided the width and height
    if (width== null && height== null){
        console.error('you must provide a width and height !');
        // return;
    } else if (width== null){
        console.error('you must provide a width !');
        //return;
    }else if (height== null){
        console.error('you must provide a height !');
        //return;
    }else{
       area=width*height;
    }
       return area;
    

    area=width*height;
    return area;
    //printing out  and returning are Not the same 
    //console.log('function calculateArea' );

}
//2. function expression
const calculateAreaOfCircle=function(radius){
    return Math.PI*radius*radius;
}
console.log('the circle with radius 7.6 has area of:' , 
calculateAreaOfCircle(7.6));

//3. arrow functions
const calculateAreaOfTriangle=(base, height)=>{
    return 0.5 * base * height;
}
console.log('the triangle  has area of:' ,
calculateAreaOfTriangle(7, 15));

//call it
let area1=calculateArea();
console.log('this  area is:' , area1);

let area2=calculateArea(8);
console.log('this  area is:' , area2);

let area3=calculateArea(8, 3);
console.log('this  area is:' , area3);

//JavaScript Arrays
//1. Array definition
//ordered
//zero-indexed
//10 - index 0, 25 - index 1, ...
const scores = [10, 25, 7, 42, 18];
//10
scores[0];
console.log(scores[0]);//10
console.log(scores[3]);//42
console.log(scores[4]);//18
console.log(scores[1]);//25
console.log(scores[2]);//7

let governors  = [
    "Johnson Sakaja",
    "Cecily Mbarire",
    "Ann Waiguru",
    "Anyang' Nyongo"
]; 

console.log(governors[0]);//JS
console.log(governors[3]);//AN
//n-d arrays
// (2d)
let senators = [
    [1, "Mohammed Faki", "ODM"],
    [2, "Issa Juma", "ODM"],
    [3, "Steward Madzayo", "ODM"]
];
//print out Mohammed Faki
console.log(senators[0][1]);//Mohammed Faki
console.log(senators[0][2]);//ODM
//print out Issa Juma
console.log(senators[1][1]);//Issa Juma
console.log(senators[1][2]);//ODM
//print out Stweard Madzayo
console.log(senators[2][1]);//Steward Madzayo
console.log(senators[2][2]);//ODM

//3D
let sample_3d = [
    ["one",
        ["two"]
    ],
    ["three",
        ["four"]
    ],
];

//size or length of an array
//Kenya has b governors
console.log('Kenya has ', governors.length, 
    ' governors');
//Kenya has c senators
console.log('Kenya has ', senators.length, 
    ' senators');

// map
let double_scores = scores.map(score => score * 2);
console.log(double_scores);
// filter (get scores above 30)
let scores_above_30 = scores.filter(score => score > 30);
console.log(scores_above_30);

//loop
governors.forEach(function(governor){
    console.log(governor);
});

senators.forEach(function(senator_array){
    console.log(senator_array[1]); //names

});

//@TODO : Objects
let studentObject={
    name:"Colleen",
    "admision number": 1,
    course:"BBIT",
    Gender:"female",
     fees_paid:true,
     unit:"web development",
     attendance: 20,
     updateAttendance:function(){
        this.attendance =this.attendance+1;
        //this attendance+=1
     },
     clubs:[
        'snug','drama','mental health'

     ]
}
// access
console.log(studentObject.name);//dot notation

console.log(studentObject["admision number"]);//bracket notation
console.log(studentObject["unit"]);

console.log(studentObject);
studentObject.updateAttendance();//this adds one to the attendance
studentObject.updateAttendance();//this adds one to the attendance
studentObject.updateAttendance();//this adds one to the attendance
studentObject.updateAttendance();//this adds one to the attendance
console.log(studentObject.attendance);//21

//loop

//keys of an object
let studentObjectKeys=Object.keys(studentObject);

//values of an object
let studentObjectValues=Object.values(studentObject);

//keys and values of an object
let studentObjectKV=Object.entries(studentObject);

console.log(studentObjectKeys);//an array of keys
console.log(studentObjectValues);//an array of values
console.log(studentObjectKV);//an array of arrays of key and value

studentObjectKeys.forEach(function(key){
    console.log(key);//name
    //console.log(key);//admision number 2nd run
    //console.log(key);//course 3rd run
});

//DOM
 console.log(document);//document object
 console.log(typeof (document));//type of document

 //accessing elements from our page
 //vintage methods
 let heading= document.getElementById('mainHeading');
 let form_row =document.getElementsByClassName('form-row');
 //modern
 let interactive_lab_section=document.querySelector("#interactive-lab");
 let form_row_v2= document.querySelector(".form-row");
 let interactive_lab_paragraph= document.querySelector("#interactive-lab p");

 //querySelectorAll-return all matching
 let sections=document.querySelectorAll("section");

 console.log('===DOM Access things from my page===');
    console.log(heading);
    console.log(form_row);
    console.log(interactive_lab_paragraph);
     console.log(interactive_lab_paragraph.textContent);
    console.log(sections);

    console.log('===DOM Access things from my page===');
interactive_lab_paragraph.textContent="Text changed!";

let previewImage= document.querySelector("img");
previewImage.setAttribute("title","New Image Title");
console.log(previewImage);

//we can change the css
interactive_lab_paragraph.style.color="green";

console.log("===Handling event on your page===");

//case 1-click

//1a)get the element fron our page via the dom(d)ocument 
let changeTextBtn=document.querySelector("#changeTextBtn");

//1b) attach an event listener to the element a.k.a handle the event
changeTextBtn.addEventListener("click",function(event){
    //1c)do something
    console.log("Someone clicked me!");
    let demoText=document.querySelector("#demoText");
    demoText.textContent="i have been changed coz you clicked";
});

//case2-highlighting sections on click
let highlightSectionsBtn=
document.querySelector("#highlightSectionsBtn");
let allSections=
document.querySelectorAll("section");
    
highlightSectionsBtn.addEventListener("click", event=>{
  //function body a.k.a what happeneds when the button is clicked
  //console.log("highlight sections button clicked");
  //console.log(allSections);

  allSections.forEach(section=>{
    section.classList.toggle("section-highlight");
  });
});

//case3-greetings
let nameInput=document.querySelector("#nameInput");//textbox
let nameOutput=document.querySelector("#nameOutput");//paragraph
//when someone enters a name(input)
nameInput.addEventListener("input", event=>{
    //console.log("typing....");
    nameOutput.textContent="Hello " + nameInput.value + "!";
});

//case4-character counter
let commentInput=document.querySelector("#commentInput");//text area
let charCount=document.querySelector("#charCount");//paragraph

commentInput.addEventListener("input", event=>{
    let totalChars=commentInput.value.length;//number of characters typed into the text area
    charCount.textContent="Characters: "+ totalChars;
    
    //@TODO: MODIFY THIS TO COUNT THE NUMBER OF WORDS INSTEAD OF CHARACTERS
});

//case5- keyboard event
let keyOutput=document.querySelector("#keyOutput");//paragraph

document.addEventListener("keydown", event=>{
    keyOutput.textContent="Key pressed: " + event.key;
});

//case6 - adding items to a list
let wishlistInput=document.querySelector("#wishlistInput");//textbox
let addWishlistButton=document.querySelector("#addWishlistForm button");// add button
let wishlistItems=document.querySelector("#wishlistItems");//ul( unordered list)

addWishlistButton.addEventListener("click", event=>{
    event.preventDefault();// stop form from beeing submitted

    //we only want to add when  there is a value in the wishlistinput
    if(wishlistInput.value !=""){
    console.log("you typed" +wishlistInput.value);

    //dynamically create elements
    let li=document.createElement("li");
    let button=document.createElement("button");
    li.textContent=wishlistInput.value;//<li> TEXT _CONTENT</li>
    button.textContent="Delete";//<button>Delete</button>

    //add an event listener to the new element
    button.addEventListener("click", event=>{
        li.remove();
    });

    //add the button to the li(list item)
    li.appendChild(button);//<li> TEXT_CONTENT <button></button></li>
   
    //addd the new li to the existing ul(unordered list)
    wishlistItems.appendChild(li);
    //we clear the wishlistinput
    wishlistInput.value="";

    }else{
        alert("Please type a wish");
    }

});

//case 6b- remove elements from the list
let deleteButtons=document.querySelectorAll("#wishlistItems button");
console.log(deleteButtons);

let firstDeleteButton=document.querySelector("#wishlistItems button");
console.log(firstDeleteButton);
//deleteButtons is a  NodeList (a.k.a.)1 or many buttons as list []
deleteButtons.forEach(button=>{
    //one button at a time
    button.addEventListener("click", event=>{
       // console.log("delete button has been clicked");
       button.parentElement.remove();
       //<li>
       // Something <button>Delete</button>
       // </li>
       //button.closest("li").remove();
    });
});

//case 7-form submit,show the submitted details on the page
let feedbackForm=document.querySelector("#feedbackForm");//form
let feedbackNameOutput=document.querySelector("#feedbackNameOutput");//div

feedbackForm.addEventListener("submit", event=>{
    //prevent the form from being submitted normally
    event.preventDefault();
    //console.log("form submitted");

    //get the form inputs
    let nameInput=document.querySelector("#fanName");
    let emailInput=document.querySelector("#fanEmail");
    let messageInput=document.querySelector("#fanMessage");

    //mke it clear for you
    let name=nameInput.value;
    let email=emailInput.value;
    let message=messageInput.value;
    //here- validate, names can only be letters and space AN
    //regex
    


    //update the div (feedbackOutput) with the values
    feedbackOutput.innerHTML=
    "<b>Feedback Submitted</b><br>" +
    "<p>Name: " + name + "</p>" +
    "<p>Email: " + email + "</p>" +
    "<p>Message: " + message + "</p>";

    ///clear the inputs fields
    nameInput.value="";
    emailInput.value="";
    messageInput.value="";

    //bonus:
    feedbackOutput.classList.add("success-text");

});
//forgotten case
let resetBtn=document.querySelector("#resetBtn");
let demoText=document.querySelector("#demoText");
resetBtn.addEventListener("click", event=>{
    //undo changes
    demoText.textContent="click the button to modify this text using javascript";
    //highlight sections-try it out later
});
