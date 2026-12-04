/*
 Buat program untuk menghitung total belanja customer dengan ketentuan:
 - Apabila total belanja >= 200.000 dan memiliki member -> Akan mendapatkan diskon sebesar 5%
 - Apabila total belanja >= 200.000 dan tidak memiliki member -> Akan mendapatkan diskon sebesar 3%
 - Apabila total belanja < 200.000 (member/non-member) -> Tidak mendapatkan diskon

 Example:
 
 const totalPrice = 210000
 const isMember = true

 Output:
    Total Belanja : RP210.000
    Diskon: 5%
    Potongan: Rp10.500
    Total Bayar: 199.500

    */






const totalPrice = 210000;
const isMember = true;
const minPurchase = 300000;
let discount = 0;
let deduction = 0;


if (totalPrice >= minPurchase && isMember === true) {
    discount = 0.05;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
} else {
    discount = 0;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
}

console.log (`1
    Total Belanja: ${totalPrice} \n 
    Diskon: ${ discount}% \n 
    Potongan: ${deduction} \n 
    Total Bayar: ${totalPayment}
    `);
    