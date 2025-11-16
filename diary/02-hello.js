// console.log("hello world");
// let age = 18 ; 
// const hangso = 3.14 ;
// let userName = "duc anh"; 
// console.log(hangso) ;
const user = {
  name: "A",
  age: 20
};
user.name = "B";
user.city = "ha noi";
delete user.age ;
// console.log(user);
// tạo object lồng bên trong
user.address = {};
user.address.province = "Ha Noi";
user.address.isCapital = true;
user.address.country = "Viet Nam";
// console.log(user);
delete user.address.isCapital   ;
console.log(user);
