async function GetPosts (){
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');

        if (!res.ok) throw new Error('Fetch failed!');

        const data = await res.json();

        console.log(data);
       }catch (error) {
        console.log(error);
       }
    }

    GetPosts();

    const carts = ['Kaos', 'Sepatu', 'Celana'];

    function DeleteItem() {
        return new Promise((resolve, reject) => {
            setTimeout (() => {
                if (carts.length === 0)
                    return reject('Cannot delete data. Carts already empty!');

                carts.pop();
                return resolve('Delete item success');
        
            }, 2000);
        });
    }

    function getItem() {
        return new Promise((resolve, reject) => {
            setTimeout (() => {
                if (carts.length > 0) return resolve(carts);

                return reject('Carts already empty!');
            
            }, 1000);
        });
    }

    async function Main() {
        try {
            const res = await DeleteItem();
            console.log(res);
            const res1 = await DeleteItem();
            console.log(res1);
            const res2 = await DeleteItem();
            console.log(res2);
            const res3 = await DeleteItem();
            console.log(res3);
          } catch (error) {
            console.log('>>>');
            console.log(error);
    }

    Main();
          
         }