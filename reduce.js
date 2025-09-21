

const nums = [1,2,3,4,5]

let totalSum = 0

for (let i = 0; i < nums.length; i++) {
    const e = nums[i];
    totalSum = totalSum + e
}
console.log('for',totalSum)


const totalS = nums.reduce((box, e) => {
    return box + e
},0)

console.log('reduce', totalS)