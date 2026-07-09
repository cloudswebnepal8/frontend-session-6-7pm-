let studentData = [
    {
        name: "ajay",
        age: 25
    },
    {
        name: "ajaya",
        age: 26
    },
    {
        name: "Mandira",
        age: 22,
        // position:"Full stack developer"
    },
    {
        name: "rakshya",
        age: 21
    }
]
// console.log(studentData[2].name)   //access property


//updating the name
// studentData[2].name = "Mandira Shrestha";
// console.log(studentData[2])


// adding the property in the object 
// studentData[2].position="Full Stack Developer";
// console.log(studentData[2])

//deleting the properties 
delete studentData[0].age;
console.log(studentData[0])
