// ****CREATING DATE OBJECT

// Current date and time
let currentdate=new Date();
console.log(currentdate);

//Specific date

let date1=new Date("2026-10-30");
console.log(date1);

//specific date and time
let date2=new Date("2025-10-30T20:30");
console.log(date2)

//using parameters
let date3=new Date(2004,10,30,20,30,59);
console.log(date3);


//*****DATE METHODS(GET METHODS)

let date=new Date();
// 1. getFullYear()
console.log(date.getFullYear()); //2026

// 2. getMonth()
console.log(date.getMonth()) //5

// 3. getdate()
console.log(date.getDate()); //22

// 4. getHours()
console.log(date.getHours()); //11

// 5. getMinutes()
console.log(date.getMinutes()); //11

// 6. getMilliseconds()
console.log(date.getMilliseconds()); //777

// 7. getTime()
console.log(date.getTime()); //1782106865179    it get total milli seconds from 1970



//DATE METHODS(Set methods)

let d1=new Date()

// 1. setFullyear()
d1.setFullYear(2027);

// 2. setMonth()
d1.setMonth(10);

// 3. set Date()
d1.setDate(30);

// 4. setHours()
d1.setHours(17)

// 5. setMinutes
d1.setMinutes(45);

// 6. setseconds()
d1.setSeconds(58);

// 7. setMilliseconds
d1.setMilliseconds(59);

console.log(d1);        //Tue Nov 30 2027 17:45:58 GMT+0530 (India Standard Time)

//DATE FORMATTING METHODS

let d2=new Date();

// 1. toDateString()
console.log(d2.toDateString());//Mon Jun 22 2026

// 2. toTimeString()
console.log(d2.toTimeString());   //11:36:08 GMT+0530 (India Standard Time)

// 3. toLocaleDateString()
console.log(d2.toLocaleDateString()); //6/22/2026

// 4. toLocalTimeString()
console.log(d2.toLocaleTimeString());  //11:40:08 AM

// 5. toLocaleString()
console.log(d2.toLocaleString());  //6/22/2026, 11:36:08 AM




// **** INTERVIEW QUESTIONS

// 1. Date.now()
console.log(Date.now());  //1782109386355

// 2. Calculate Age()

let bornDate=2004;
let currentyear=new Date().getFullYear();
console.log(currentyear-bornDate);  //22

// 3. Check weekend or weekday

let day=new Date().getDay();
if(day===0||day===6)
{
    console.log(weekend);
}
else{
    console.log("weekday"); //weekday
}

// 3. days between two dates

let dateA=new Date().getDate();
let dateB=("21-9-2026");
let diff=dateB-dateA;
console.log(diff);