const products = [
  {
    name: 'Car',
    price: 70,
    stock: 2
  },
  {
    name: 'bus',
    price: 120,
    stock: 10
  }
]

 function addNewAttr(array) {
  const products2 = array.map(item => {
    return {
      ...item,
       taxes: Math.trunc(item.price * .19)
     }
   })
   return products2
}

console.log(addNewAttr(products))
