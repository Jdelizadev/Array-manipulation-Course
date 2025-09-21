//clase de uso de map avanzado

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


console.log('original', users)
//Aqui estamos convirtiendo con .map un array de objetos completos por un array de solo valores numericos en cuestion
const res = users.map(item => item.sales)
console.log('res', res)

//aqui estamos creando un nuevo array con el .map, ya que es lo que nos devuelve este metodo, con los objetos del original pero agregando un atributo a cada objeto sin modificar el original
const res2 = users.map(item => {
    return {
        tax: .19,
        ...item
        
    }
})

console.log('original', users)
console.log('res2', res2)
