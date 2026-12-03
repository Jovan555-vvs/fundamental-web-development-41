// WRITE A CODE TO FIND AREA OF RECTANGLE
// WRTIE A CODE TO FIND PERIMETER OF RECTANGLE
//WRITE A CODE TO FIND DIAMETER, CIRCUMREFERENCE AND AREA OF A CIRCLE
// WRITE A CODE TO FIND ANGLESOF TRIANGLE IF TWO ANGLES ARE GIVEN
//WRITE A CODE TO CONVERT DAYS TO YEARS, MONTH AND DAYS.
// WRITE A CODE TO GET DIFFERENCE BETWEEN DATES IN DAY

// EXC1
const lenght = 5;
const width = 3;

const area = lenght * width;
console.log(area);






// EXC2
const length = 5;
const witch = 3;

const perimeter = 2 * (length + witch);
console.log(perimeter);






// EXC3
const radius = 5;
const diameter = 2 * radius;
const circumference = 2 * 3.14159 * radius;
const circleArea = 3.14159 * radius * radius;

console.log(`diameter = ${diameter}`);
console.log(`circumference = ${circumference}`);
console.log(`area = ${circleArea}`);






// EXC4
const angleA = 80;
const angleB = 65;

const angleC = 180 - angleA - angleB;
console.log(angleC);






// EXC5
function convertDays(totalDays) {
  const years = Math.floor(totalDays / 365);
  const remainingAfterYears = totalDays % 365;
  const months = Math.floor(remainingAfterYears / 30);
  const days = remainingAfterYears % 30;

  return `${totalDays} days = ${years} year, ${months} month, ${days} days`;
}

console.log(convertDays(400));
console.log(convertDays(366));






//EXC6
const date1 = new Date("2022-01-20");
const date2 = new Date("2022-01-22");

const millisecondsPerDay = 1000 * 60 * 60 * 24;
const dateDifference = Math.abs(date2 - date1) / millisecondsPerDay;

console.log(dateDifference);
