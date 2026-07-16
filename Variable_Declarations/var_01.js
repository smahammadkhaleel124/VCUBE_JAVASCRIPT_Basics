var age = 25;   //Declaration of a variable
console.log(age);  //printing the value

var age = 35;    // re-declaration
console.log(age); // o\p__35
age = 45;
console.log(age);   // re-assigning 
{
    console.log(age);  // out side block of code printing inside the code
    var age = 46;  // inside declaration
    console.log(age);
    var bike = "DUKE"
    console.log(bike);
}
console.log(age);  // inside the code out side declaration
console.log(bike); 

