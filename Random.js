//GENERATING RANDOM NUMBERS
// EXAMPLES----OTP generation
//random number between 0 to 9

console.log(Math.floor(Math.random()*10));

//random number betweem 1 to 10
console.log(Math.floor(Math.random()*10)+1);

//random numbers betwwen 1 to 100
console.log(Math.floor(Math.random()*100));

//random numbers between min and max
//4 digit otp
let min=1000;
let max=9999;
console.log(Math.floor(Math.random()*(max-min+1))+min);

// 6 digit otp

let minn=100000;
let maxx=999999;
console.log(Math.floor(Math.random()*(maxx-minn+1))+minn);