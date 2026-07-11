class student{
    studentId: number;
    name: string;
    email: string;

    constructor(Id:number,name:string,email:string){
        this.studentId=Id;
        this.name=name;
        this.email=email;
    }

    displayinfo():void{
     console.log(`Student ID: ${this.studentId}`) 
        console.log(`Student Name: ${this.name}`)
         console.log(`Student Email: ${this.email}`);
    }
 
}

let stu=new student(1,"Dnyaneshwar","abc@gmail.com")
 stu.displayinfo()




 /*3 kinds properties  1. Readonly 2. Optional 3. Static 
  2 types of methods 1. nonstatic method 2. Static method
  */

  class testEngineer {  // let,const, var is only for variables not for properties inside class

    readonly empid: number;//readonly property can be initialized only once and cannot be modified later
    name: string;//regular property can be modified later
    framework?: string; //optional property may or may not be present in the object
    static company: string="ABC Company"; //static property shared along multiple objects of the class and can be accessed without creating an instance of the class and  
    // access through class name

     constructor(empiid:number,name:string,framework?:string){
        this.empid=empiid;
        this.name=name;
        this.framework=framework;
     }

     dispalyinfo():void{
        console.log("Employee ID:" ,this.empid);
        console.log("Employee Name:",this.name)
        console.log("Employee Framework:",this.framework)
        console.log("Employee Company:",this.company)
            }

            changeCompany(newCompany:string):void{
                // this.company=newCompany//Error: Cannot assign to 'company' because it is a read-only property.
                testEngineer.company=newCompany//Correct way to change static property through class name
            }

            console.log(this.comapany) //Error: 'this' cannot be used in a static context. Static properties should be accessed through the class name, not through 'this'.
            console.log(testEngineer.company) //Correct way to access static property through class name

}