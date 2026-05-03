function Students(name, fatherName, age, attendance, totalClasses){
    this.name = name;
    this.fatherName = fatherName;
    this.age = age;
    this.attendance = attendance;
    // this.totalClasses = totalClasses;
}

Students.prototype.totalClasses = 60;

// contractor function
Students.prototype.isStudentPunctual = function (){
    var userAttendance = this.attendance / this.totalClasses;
    if(userAttendance >= 0.9){
        return true;
        } else {
            return false;
            }
}

var student1 = new Students(`Talha`, `Naeem`, 27, 100, 100);
var student2 = new Students(`Sarfraz`, `Ali`, 50, 100, 100);
var student3 = new Students(`Hameed`, `Gul`, 80, 100, 100);

console.log(student1);
console.log(student1.attendance);