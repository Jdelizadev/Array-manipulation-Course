//En esta clase vimos el metodo filter, que es inmutable entonces devuelve un nuevo array por defecto con aquellos elementos del array otiginal que cumplan la condicion escrita

const original = ['hello', 'world', 'javascript', 'rainde']
const newArray = []

for (let i = 0; i < original.length; i++) {
    const item = original[i];
    if (item.length >= 6) {
        newArray.push(item)
    }
}

console.log('original', original )
console.log('filter forced', newArray )

const res = original.filter(item => item.length >= 6)

console.log('res', res)


const users = [
    {
        customerName: 'Jaime',
        sales: 70,
        active: true
    },
    {
        customerName: 'Alex',
        sales: 100,
        active: false
    },
    {
        customerName: 'Josu',
        sales: 40,
        active: true
    }
]

const delivered = users.filter(i => i.active)
const dlvCost = users.filter(i => i.active && i.sales >= 60)
console.log(delivered)
console.log(dlvCost)


const users2 = [
    {
        customerName: 'Jaime',
        sales: 70,
        active: true
    },
    {
        customerName: 'Alex',
        sales: 100,
        active: false
    },
    {
        customerName: 'Josu',
        sales: 40,
        active: true
    }
]

const searchByName = (dbList, name) => {
    const res = dbList.filter(i => i.customerName === name)
    return res
}

console.log(searchByName(users2, 'Jaime'))

const users3 = [
    {
        customerName: 'Jaime',
        sales: 70,
        active: true
    },
    {
        customerName: 'Yamileth',
        sales: 100,
        active: false
    },
    {
        customerName: 'Jorge',
        sales: 40,
        active: true
    }
]

const search = (query) => {
    const lowerCaseQuery = query.toLowerCase()
    return users3.filter(i => {
        return i.customerName.toLocaleLowerCase().includes(lowerCaseQuery)
    })
}
console.log(search('m'))