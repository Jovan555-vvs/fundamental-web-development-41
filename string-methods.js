// METHODS : Code siap pakai, berfungsi untuk memanipulasi data

// String Methods
// Slice
// .slice (startIndex, endIndex)
const description = 'Lorem ipsum dolor amet';
console.log(description.slice(0,5)); // slice index 0 sampai index 5 (tidak termasuk index 5)
console.log(description.slice(3, 6)); // slice index 3 sampai index 6
console.log(description.slice(8, 4)); // output nya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description,slice(0, 1000);





// Substring
// .substring (startIndex , endIndex)
const tittle = 'Belajar pemrograman';
console.log(tittle.substring(0,5)); // slice index ke 0 sampai index ke 4






// Replace
// .replace(findText, newText)
const desc = 'Belajar pemrograman Javascript dan Javascript');
console.log(desc.replace('javascript', 'Typescript'));

//ToUppercase & ToLowercase
.toUppercase -> Mengkonversi menjadi huruf besar
.toLowercase -> Mengkonversi menjadi huruf kecil 

const alphabet = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());




// IndexOf & LastIndexOf
// .indexOf -> MENCARI INDEX SUATU DATA
// .lastIndexOf -> MENCARI INDEX SUATU DATA

const characters = 'Purwadhika Digital School';
console.log(characters.indexOf('A'));
console.log(characters.lastIndexOf('a');

// Search
// .search(findText) -> mencari suatu karakter, outputnya berupa boolean
const Description = 'Belajar Web Development';
console.log (description.search('W'));
