// // object 
// let studentData = {
//     name: "Ajay sir!",
//     address: {
//         country: "Nepal",
//         city: "Ktm"
//     },
//     age: 20
// }
// console.log(studentData.address.country)

// // update the value to "Mandira mam"
// studentData.name = "Mandira Mam!!"
// console.log(studentData.name)

// //adding the properties in object

// studentData.email = "mandirashrestha@gmail.com"
// console.log(studentData)

// //delete the property from object 
// delete studentData.age;
// console.log(studentData)




let studentDatas = [
    {
        name: "Ajay sir!!",
        age: 25
    },
    {
        name: "Rakshya",
        age: 24
    },
    {
        name: "muskan",
        age: 22
    },
    {
        name: "mandira",
        age: 22
    }
]
console.log(studentDatas[0].name) //accessing properties

studentDatas[0].faculty = "CSIT"
console.log(studentDatas)           //adding the properties in existing objects 

delete studentDatas[0].age
console.log(studentDatas)           //deleting the existing properties



// function syntax
// function name() {

// }

function greet() {
    console.log("hello");
    alert("welcome")
}

greet()
greet()
