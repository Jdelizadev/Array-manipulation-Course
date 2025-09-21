
const nums = [1,2,3,4,4,3,3,2,2,1,1,1]

const res = nums.reduce((obj, i) => {

    if(!obj[i]) {
        obj[i] = 1
    } else {
        obj[i] = obj[i] + 1
    }
    return obj
}, {})

console.log(res)


const users = [
   {
    name: 'jaime',
    age: 24,
    level: 'Medium'
   },
   {
    name: 'jaime',
    age: 24,
    level: 'high'
   },
   {
    name: 'jaime',
    age: 24,
    level: 'high'
   },
   {
    name: 'jaime',
    age: 24,
    level: 'Medium'
   },{
    name: 'jaime',
    age: 24,
    level: 'low'
   },{
    name: 'jaime',
    age: 24,
    level: 'low'
   }
]

const res1 = users
.map(i => i.level)
.reduce((obj, e) => {

    if(!obj[e]){
        obj[e] = 1
    } else {
        obj[e] = obj[e] + 1
    }

    return obj
}, {})

console.log('Reduce-reloaded', res1)