

class animals{

    z : string = "Zebra";  //instance-non static variables
    static t : string = "Tiger"  // static variables

    vegitarian() : void{          // non static method

        console.log("Here z is for : "+this.z);
       // console.log("Here t is for : "+this.t);// here gitting an undifined

    }
    static nonvegitarian() : void{       // static method
       // console.log("Here z is for : "+this.z); // here gitting an undifined 
        console.log("Here t is for : "+this.t);
    }
}
let k = new animals();
k.vegitarian();  // calling non static method using object referance
animals.nonvegitarian(); 

//  static variables and non static variables are printed saperately.
