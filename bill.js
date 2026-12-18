// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;
console.log(bill);
console.log(leftover);
console.log(eachShare);
const isEvenFriends = friends % 2 === 0;
console.log(isEvenFriends);
const canPayMyShare = wallet >= eachShare && bill > 0;
console.log(canPayMyShare);
console.log(Number("ten")); // NaN  - რადგან სიტყვა რიცხვად ვერ გარდაიქმნება
