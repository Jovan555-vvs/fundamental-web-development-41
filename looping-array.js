const products = [
    { name: 'Indomie', price: 3000},
    { name: 'Pepsodent', price: 19000},

];

products.push({name: '...', price : 111})

products[0]; // { name : 'Indomie', 'price: 3000' }
products[0].name // 'INDOMIE'
products[0].price // 300

for(let i=0; i <products.length; i++){
    console.log(products[i].name);
    console.log(products[i].price);
}

for(let product of products){
    console.log(product.name)
    console.log(product.price)
}

products.forEach ((product) => {
    console.log(product.name)
    console.log(product.price)
})