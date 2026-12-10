const carts = [];

function Deleteitem(){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if(carts.length === 0) return reject('Cannot delete data. Carts already empty!');

            carts.pop();
            return resolve('Delete item success');
         
        }, 2000);
    })
};

function GetItem(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(carts.length > 0 ) return resolve(carts);

            return reject('Carts already empty!');
        }, 1000);
    })
};

Deleteitem()
.then((res) => {
    console.log('.then');
    console.log(res);

    return GetItem();
})
.then((res) => {
    console.log('.then GetItem');
    console.log(res);
})
.catch((err) => {
    console.log('.catch');
    console.log(err);
})


// 1. RISET TENTANG FUNCTION 'fetch'
// 2. Gunakan 'fetch' untuk call ke URL API berikut: https