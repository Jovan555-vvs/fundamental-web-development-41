// LOGICAL OPERATOR
/*
 AND (&&)

 - Apabila salah 1 kondisi bernilai false, hasil akhir akan false
 - Apabila ingin output akhir bernilai true,s emua kondisi harus bernilai true

 OR (||))
 - Apabila salah 1 kondisi bernilai true, hasil akhir akan true
 - Apabila ingin output akhir bernilai false, semua kondisi harus bernilai false
 
 NOT (!)
 -Negasi/Kebalikan
 */

 // AND
 console.log(10 === 10 && 1 === '1'); // true and false -> false
 console.log(String(123) == '123' && 10 === '10' && Number('1') === '1'); // true AND false AND false -> false
 console.log(1 === 1 && 2 === 2 && 'abc' === 'abc'); // true AND true AND true -> true
 console.log(NaN === NaN);
 const RandomStr = 'z123abc1';
 console.log(parseInt(randomStr));
 console.log(Number(randomStr));
 console.log('abc' === 'ABC' || (1 === 1 && 10 === '10')); // false OR true -> true AND false -> false

 // NOT