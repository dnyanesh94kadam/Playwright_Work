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