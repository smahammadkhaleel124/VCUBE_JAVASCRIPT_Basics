//let employeedetails : String[] = ['Ramesh', '86868', 'Developer']
let studata : string[] = [ "Mahesh", '66756','21122007',"Female","Tirupathi","Eng3year",'true' ];  

let studata1 : any[] = ["Mahesh", 66756,21122007,"Female","Tirupathi","Eng3year",true];  
console.log(studata[0]);
console.log(studata);
console.log( "The Number of elements Stored" +  studata1.length);
let x : (string|number|boolean)[] = ['buygh',66756,true]

console.log(x);
// Arrays storing any type of data (not in sequence )
let playerdata : (string | number | boolean )[] = [40,'ramesh',true];
console.log(playerdata)
 //tuple---> should be in order (it should in sequence of data comparing with data type of declaration)
 let playerdata2 : [number,boolean,string]=[132, true, 'hyd'];
 console.log(playerdata2);
