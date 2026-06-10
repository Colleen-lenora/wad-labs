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