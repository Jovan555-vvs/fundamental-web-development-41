// // CLASS: TEMPLATE UNTUK MEMBUAT OBJECT

// class user {
//     username = '';
//     email = '';
//     address = '';

//     constructor(username, email){
//         this.username = username;
//         this.email = email;

//     }

//     addAddress(newAddress){
//         this.address = newAddress
//     }

//     greeting(){
//         console.log('Hello User!')
//     }
// };


// const user1 = new user('Jovanko', 'jovv@gmail.com');
// const user2 = new user('immanuel', 'imm@gmail.com');
// console.log(user1);
// console.log(user2);
// user1.addAddress('Bogor');
// console.log(user1);




// ENCAPSULATION

class bankAccount{
    fullName = '';
    #balance = 0;

    constructor(fullName, initBalance){
        this.fullName = fullName;
        this.#balance = initBalance;
        Object.freeze(this);
        this.#balance += newBalance;
    }
     set updateBalance(newBalance){
        if(newBalance <= 0 ) return

        this.#balance += newBalance;
     }

     get readBalance(){
        return this.#balance
     }
};

const user01 = new bankAccount('M. Defryan', 1000000);
// user01.balance = -999;
user01.updateBalance = 500000;
console.log(user01.readBalance)
console.log(user01);
