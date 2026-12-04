// for loop

//example 1
for (let i = 0; i < 5; i++) {
    // console.log("Iteration:", i);
}

//example 2
for (let i = 4; i >= 0; i--) {
    // console.log("Iteration:", i);
}

// while loop

let j = 0;

while (j < 5) {
    let text = "Iteration: " + j;
    //console.log("Iteration:", j);
    j++;
}

console.log(text)


// calculate the sum of prices

const prices = [2000, 3500, 1500, 4000, 2500, 6000, 3000, 4500, 5000, 7000];

let totalPrice = 0;

for (let i = 0; i < prices.length; i++) {
    totalPrice += prices[i];
}
// console.log(totalPrice);


// find the even numbers in an array

const numbers = [12, 7, 18, 5, 20, 9, 14];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(`${numbers[i]} is an even number`);
    }else{
        console.log(`${numbers[i]} is an odd number`);
    }
}