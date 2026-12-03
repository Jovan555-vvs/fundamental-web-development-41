// Sembunyikan 3 digit terakhir nomor telepon
const phoneNumber = "62838353512960";
const hiddenPhoneNumber = phoneNumber.slice(0, -3) + "***";

console.log(hiddenPhoneNumber);
