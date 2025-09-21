
const nums = [1,2,3,4]

const newArray = []

for (let i = 0; i < nums.length; i++) {
    const element = nums[i];
    newArray.push(element * 2)
}

console.log('for:',     newArray)

const cook = nums.map(item => item * 2)

console.log('Map:' , cook)

function multiplicarPorDos (array) {
    const result = array.map(item => item * 2)
    return result
}
console.log(multiplicarPorDos(first))

const first = [1,2,3,4]

function multiplicarPorTres (array) {
    const result = []
    for (let i = 0; i < array.length; i++) {
        const element = array[i] * 3;
        result.push(element)
    }
    return result
}

console.log(multiplicarPorTres(first))