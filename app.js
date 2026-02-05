// ---------------------------------------------
console.log("Exercise 1: Price After Discount");
// ---------------------------------------------
function applyDiscount(price, discount) {
  return price - discount
}

console.log(applyDiscount(1000, 200)); // 800
console.log(applyDiscount(500, 50));   // 450

// ---------------------------------------------
console.log("Exercise 2: Student Passed or Failed");
// ---------------------------------------------

function checkResult(marks) {
  if (marks >= 50){
    return "student is pass"
  }else{
    return "student is fail"
  }
}

console.log(checkResult(70)); // Pass
console.log(checkResult(40)); // Fail

// ---------------------------------------------
console.log(" Exercise 3: Callback – Order Processing");
// ---------------------------------------------
function orderready(){
  console.log("order is ready");
}

function placeOrder(callback) {
  console.log("order placed!");
  callback()
}

placeOrder(orderready)


// ---------------------------------------------
console.log(" Exercise 4: Callback with Data");
// ---------------------------------------------

function recived(otp){
  console.log("otp recieved", otp); 
}

function sendOTP(cb, otp){
  console.log("sending OTP....")
  cb(otp)
}


sendOTP(recived, 1234)

// ---------------------------------------------
console.log(" Exercise 5: Call by Value – Wallet Balance");
// ---------------------------------------------

let mybalance = 1000;

function addmoney(balance){
  balance = balance + 500
  return balance
}

let newbalance = addmoney(mybalance);

console.log(`original balance = ${mybalance}`);
console.log(`returned balance = ${newbalance}`);

// ---------------------------------------------
console.log("  Exercise 6: Call by Reference – Shopping Cart");
// ---------------------------------------------

let Shopping = ["shirt","pant"]

function additem(cart){
  cart.push("shoes")
  return cart
}
console.log(`before array ${Shopping}` );

additem(Shopping)
console.log(`after array ${Shopping}` );

// ---------------------------------------------
console.log("  Exercise 7: Update Object (Call by Reference)");
// ---------------------------------------------
let user = { name: "Ali" };

function updateName(name){
 return name = "ahmed"
}

console.log("before update name is "+ user.name);
console.log("after update name is "+ updateName(user.name));

// ---------------------------------------------
console.log("  🔥 Bonus Exercise: Callback + Calculation");
// ---------------------------------------------

function addNumbers(x,y){
  let result = x + y
  console.log(`result ${result}`);
}

function calculate(cb, a,b){
  cb(a,b)
}

calculate(addNumbers, 5, 10);