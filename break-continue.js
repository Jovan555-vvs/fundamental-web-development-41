// BREAK : Menghentikan looping
// CONTINUE: Melewati 1x looping

// BREAK
for(let i=5; i<10; i++){
    console.log(i); // 5 > 6 > 7
    if(i === 7) break;
}

// CONTINUE
for(let i=5; i<=10; i++){
    if(i === 7) continue;
    console.log(i);
}

//  MENGGANTI KARAKTER RANDOMSTRING MENGGUNAKAN LOOPING

const randomStr = 'Belajar Webdev';
for(let i=0; i<=randomStr.length; i++){
}



// Input
// Const randomStr = Belajar
// c
// onst findChar = a

// Output = 3


{

const randomStr = 'Belajar'
const findChar = 'a'
}

for (let i = 0; i < randomStr.length; i++) {
    if (randomStr[i] === findChar) {
        console.log(i);
        break;

    }
}
