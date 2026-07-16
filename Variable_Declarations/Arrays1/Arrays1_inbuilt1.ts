
let vehicals : string[]=['Bike','car','bus','scooty','lorry','train'];
console.log(vehicals);
/*
// printing index based element
console.log (vehicals[4])

// printing element based index
console.log(vehicals.indexOf('Bike'))
console.log(vehicals.indexOf('car'))

let vehicals1 : string[]=['cycle','metro','jeep','bollero','thar'];
//let vehicals : string[]=['Bike','car','bus','scooty','lorry','train'];
console.log(vehicals);

console.log(vehicals1);

// adding vehicals and vehicals 2

let vehi : string[]= vehicals.concat(vehicals1);
console.log(vehi);


// inserting an element starting and end of an array

//let vehicals : string[]=['Bike','car','bus','scooty','lorry','train'];
console.log(vehicals);
vehicals.unshift('toyoto'); // adding at first
console.log(vehicals);
vehicals.push('KIA');   // adding an element at the last of array
console.log(vehicals);

// remove an element 
vehicals.shift();     // remove an element at the first
console.log(vehicals);

vehicals.pop();       // remove an element at the last
console.log(vehicals);
// delete elements 
vehicals.splice(1, 4);  // bsed on index certain limite of index
 console.log(vehicals); 

 // adding elements in between 
 vehicals.splice(1, 4,)    //// here we delete some elements based on inex
 vehicals.splice(1, 4, 'hundai','tata','zimmi','Bmw'); // here we delete some elements and adding some elements 

 console.log(vehicals); 
// Extracting the values based on index from an array
//let vehicals : string[]=['Bike','car','bus','scooty','lorry','train']; 
let vehicals1 : string[] = vehicals.slice(0,2);
// here we see only 1 to 3 indexed elements

let vehicals2 : string[] = vehicals.slice(-1);
// here we see higest indexed element

console.log(vehicals1);
console.log(vehicals2);  
// reverse printing 

let vehicals3 : string[] = vehicals.reverse();
console.log(vehicals3)   


// sorting the data 
let mynum : number[] = [86,45,63,787,0,9,12,5];
console.log(mynum);

console.log(mynum.sort()); // normal sorting without proper sorting

console.log(mynum.sort((x , y) => x - y)); // for acsending order
console.log(mynum.sort((x , y) => y-x));   // for decent order



// want to add element for above elements
let mynum : number[] = [86,45,63,787,0,9,12,5];
console.log(mynum);
let newadded : number[]=(mynum.map(h =>h+3));  //  mapping every element with 3
console.log(newadded);


let h: number = 63;
console.log(h/3); 

console.log(h%3); // remainder

// filter 

let mynum : number[] = [86,45,63,787,0,9,12,5];
console.log(mynum);

let withoutfour : number[] = mynum.filter (w=> w%4 != 0) 
console.log(withoutfour);  // not divided with 4

*/


