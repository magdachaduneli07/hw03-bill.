// split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;
const isBillValid = billText === "87";
const canPay = wallet >= share && bill > 0;
const invalidNumber = Number("ten");

console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Leftover:", leftover);
console.log("Each friend pays:", share);
console.log("Is friends count even?", isEven);
console.log("Is friends count odd?", isOdd);
console.log("Is bill valid?", isBillValid);
console.log("Can pay?", canPay);
console.log('Number("ten"):', invalidNumber);  // NaN რადგან "ten" არ არის რიცხვი
