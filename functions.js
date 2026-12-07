// function

function greet(name, course) {
    return `Hello ${name}, you are enrolled in the ${course} course.`
}

let result = greet("Timi", "JavaScript")

console.log(result)


const greet2 = (name, course) => {
    return `Hello ${name}, you are enrolled in the ${course} course.`
}

console.log(greet2("Timi", "JavaScript"))


function sum(a, b) {
    return a + b;
}

let total = sum(10, 20)

console.log(total)

export default sum;


