
class CSEClass
{
    noofStudents:number = 453;  // instance variable  //(the variables are declared inside the class but out side of the method)

    koushik() : void // method
{
 let koushikage :number =25;  // local variable //(the variables are declared inside the class in side of the method)
console.log( koushikage);

}


}
let y =new CSEClass();  // y contains data dumped from the class
console.log(y.noofStudents);  // accessing from the instance using object referance 
y.koushik();  // calling method using  object referance
