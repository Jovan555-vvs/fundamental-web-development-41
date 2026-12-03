// VARIABLE : Untuk menyimpan data/Informasi
// Syntax: var NAMAVARIABLE
var programName = 'JCWD';
console.log(programName)

// Rules pembuatan variable
// 1. Nama variable tidak boleh ambigu
var streetname = 'Bung Karno';

// 2. Nama variable bisa ditulis dengan format camelCase, PascalCase, snake-case
var studentName;
var StudentName;
var student_name;

// student score module01
var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module01 = 70;
console.log(studentScoreModule01)
console.log(student_score_module01)

// 3. Nama variable tidak boleh di awali dengan angka atau special karakter(kecuali $ dan _)
// var 5tudent;
// var @student;
//var !student;
//var _student; // Boleh
//var  $tudent; // Boleh



//                                    var        x         let          x      const
// Nama variable boleh duplikat?      YES                  NO                  NO
var studentScore = 100; 
var studentScore = 200 
console.log(studentScore); 

const programName1 = 'JCWD';
const programName2 = 'JCDM';
console.log(programName);

// Isi variable bisa diubah?          YES                  YES                  NO
// const examModule01Score = 100; 
// examModule01score = 80;
console.log(examModule01Score);

// Punya aturan scope?                NO                   YES                  YES

const footballName = 'Timnas';
{
    const footballName = 'Malaysia';
    console.log(footballName)
}
console.log(footballname)
