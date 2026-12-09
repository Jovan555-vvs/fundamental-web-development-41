// Nomor 1
console.log("Nomor 1");
function titleToNumber(charValue) {
  let result = 0;

  for (let i = 0; i < charValue.length; i++) {
    const value = charValue.charCodeAt(i) - 64;
    result = result * 26 + value;
  }
  return result;
}

console.log(titleToNumber("AB"));

console.log("Nomor 2");
// Nomor 2

function cariSemuaAngkaTunggal(nums) {
  const jumlah = {};
  const hasil = [];

  for (let i = 0; i < nums.length; i++) {
    let angka = nums[i];
    jumlah[angka] = (jumlah[angka] || 0) + 1;
  }

  for (let i = 0; i < nums.length; i++) {
    let angka = nums[i];
    if (jumlah[angka] === 1) {
      hasil.push(angka);
    }
  }

  return hasil;
}


console.log(cariSemuaAngkaTunggal([1, 2, 2, 3, 3, 4, 4, 5, 6, 7, 7])); 

{
  function singleNumbers(nums) {
    let hasil = [];
    for (let angka of nums) {
      hasil ^= angka;
    }
    return hasil;
  }
  console.log(singleNumbers([1, 2, 2, 3, 3,]));
}

// Nomor 3

console.log("Nomor 3")

function isAnagram(s, t) {
   
    if (s.length !== t.length) {
        return false;
    }

    
    const urutS = s.split('').sort().join('');
    const urutT = t.split('').sort().join('');

    return urutS === urutT;
}


console.log(isAnagram("darel", "relda"));
console.log(isAnagram("rat", "car"));       

console.log('Nomor 4');

// Nomor 4

function climbStairs(n) {
   
    if (n <= 2) {
        return n;
    }

    let satuLangkahSebelumnya = 2; 
    let duaLangkahSebelumnya = 1; 
    let totalCara = 0;

    
    for (let i = 3; i <= n; i++) {
        totalCara = satuLangkahSebelumnya + duaLangkahSebelumnya;
        
       
        duaLangkahSebelumnya = satuLangkahSebelumnya;
        satuLangkahSebelumnya = totalCara;
       
    }

    return totalCara;
}

console.log(climbStairs(6)); 
console.log(climbStairs(7));