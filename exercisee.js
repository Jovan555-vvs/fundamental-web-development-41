// EXC1


{
let angka = 25;

if (angka % 2 === 0) {
    console.log(angka + " adalah bilangan genap");
} else {
    console.log(angka + " adalah bilangan ganjil");
}

}


// EXC2



{
    let angka = 7;
let prima = true;

if (angka <= 1) {
    prima = false;
} else {
    for (let i = 2; i < angka; i++) {
        if (angka % i === 0) {
            prima = false;
            break;
        }
    }
}

if (prima) {
    console.log(angka + " adalah bilangan prima");
} else {
    console.log(angka + " bukan bilangan prima");
}
}

// EXC3



{
    let n = 5;
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum += i;
}

console.log("Jumlah = " + sum);
}



// EXC4



{
    let number = 4;
let factorial = 1;

for (let i = 1; i <= number; i++) {
    factorial *= i;
}

console.log(number + "! = " + factorial);
}


// EXC5



{
    let n = 15;
let a = 0;
let b = 1;

for (let i = 1; i <= n; i++) {
    console.log(a);

    let next = a + b;
    a = b;
    b = next;
}
}
