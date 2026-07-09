// conditional statements 
// a.if statement 
// b.if else statement 
// c.nested if statement 
// d.switch case statement 

// if statement 
// let age = 8;
// if (age > 18) {
//     console.log("You are eligible to vote !!")

// }

// if else statement 
// let age = 17;

// if (age >= 18) {
//     console.log("You are eligible to vote !!")
// }
// else {
//     console.log("You are not eligible to vote !!")
// }

// Nested if statement 
let username = "admin"
let password = "adminajay"
if (username == "admin") {
    if (password == "admin") {
        console.log("You are authorised to login!!")

    }
    else {
        console.log("Incorrect password!!")
    }
}
else {
    console.log("Unauthorized user!!")
}