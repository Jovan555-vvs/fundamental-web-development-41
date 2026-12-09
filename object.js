// OBJECT

const user = {
    username: 'jovan',
    email: 'jovan123@gmail.com',
    password: 'abc12345'

};

const user1 = {
    // ...
    // ...
    // ...
}

const profile = new Object();
profile.fullname = 'Nausandro Jovanko';
profile.address = 'Cilenggang, BSD';
profile.hobby = 'Ngegame';

console.log(user);
console.log(profile);



const student =  {
    greeting(){
        console.log('Hello Student!');
    }
}
student.greeting ();




const userProfile = {
    firstName: 'Nausandro',
    lastName: 'Jovanko',
    password: 'abc12345',
    'full-address': '...'

};
console.log(userProfile.firstName);
console.log(userProfile.lastName);
console.log(userProfile.password);
console.log(userProfile['full-address']);


// MUTABLE VS IMUTABLE
//IMUTABLE
let fullname = 'N Jovanko';
fullname[0] = 's' // TIDAK MERUBAH FULLNAME
fullname = 'N Jovanko'; // HARUS DI RE - CREATE
console.log(fullname);

// MUTABLE
const fruits = ['Anggur'];
fruits.push('Nanas');
console.log (fruits);




const vegetables = ['Brokoli', 'Sawi'];
const newVegetables = vegetables;
newVegetables.push('Kangkung');
console.log(newVegetables);
console.log(vegetables);

// SPREAD OPERATOR (UNTUK MENGHINDARI REFERENCE DATA/TYPE)
{
      const vegetables = ['Brokoli', 'Sawi'];
    const newVegetables = [...vegetables]; // ... DISEBUT DENGAN SPREAD OPERATOR
    newVegetables.push('Wortel');
    console.log(vegetables);
    console.log(newVegetables);

    const user = {
        username: 'Jovanko'
    };
    const newUser = {...user};
    newUser.password = 'abc12345';
    console.log(user);
    console.log(newUser);

}

// DESTRUCTURING ASSIGNMENT

const foods = ['Ayam Goreng', 'Kwetiau', 'Nasi Goreng'];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);
console.log(food3);

{
    const studentPwd = {
        fullName: 'Nausandro Jovanko',
        address: 'Cilenggang, BSD',
        age: 20,
    };


const {age, fullName, address} = studentPwd;
console.log(fullName);
console.log(address);
console.log(age);
}
