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