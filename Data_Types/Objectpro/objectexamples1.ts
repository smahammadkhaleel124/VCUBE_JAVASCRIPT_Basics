/* interface carinfo   // interface ---> contains of un implemented data  --> it is referance 
{
Type :string,
Modle : string,
cost : number,
colour :string,
seats :
    {
        tyoeofseat : string,
        noofseats : number,
        isworkingGood : boolean,
    }
}

let car : carinfo =
{
Type :'KIA',
Modle : "SELTOS",
cost : 1600000,
colour : 'black',
seats :
    {
        tyoeofseat : 'Rubber',
        noofseats : 7,
        isworkingGood : true,
    }
} */

//console.log(car);
//console.log(car.cost); // particular keys value
//console.log(car.seats); // sub objects data
//car.mfyear :number = 2025,  // upadating a key with value
//console.log(car);
//car.colour= "White";     // updae a value to already inserted value
//console.log(car.seats.noofseats); // getting velues of sub object
//delete car.cost ;  // delete a particuler properties
//console.log(Object.keys(car));  // getting only keys
//console.log(Object.values(car)); // gettings values only
//console.log(Object.entries (car)); // getting which ket assigned with which value in detailed
//console.log( 'colour' in car);     // geting defined data in our object or not
//console.log( typeof car.seats.isworkingGood);


interface KIAinfo   // interface ---> contains of un implemented data  --> it is referance 
{
Type :string,
Modle : string,
cost : number,
colour :string,
seats :
    {
        tyoeofseat : string,
        noofseats : number,
        isworkingGood : boolean,
    }
}
interface Hundaiinfo   // interface ---> contains of un implemented data  --> it is referance 
{
hType :string,
hModle : string,
hcost : number,
hcolour :string,
hseats :
    {
        tyoeofseat : string,
        noofseats : number,
        isworkingGood : boolean,
    }
}
let KIA : KIAinfo =
{
Type :'KIA',
Modle : "SELTOS",
cost : 1600000,
colour : 'black',
seats :
    {
        tyoeofseat : 'Rubber',
        noofseats : 7,
        isworkingGood : true,
    }
}
let Hundai : Hundaiinfo =
{
hType :'Hundai',
hModle : "i20",
hcost : 1600000,
hcolour : 'black',
hseats :
    {
        tyoeofseat : 'Rubber',
        noofseats : 7,
        isworkingGood : true,
    }
} 
let KIAandHundai ={...KIA , ...Hundai}
 console.log(KIAandHundai)