console.log('Soal Nomor 1');
interface Student {
  name: string;
  email: string;
}

function mergeStudents(
  array1: Student[],
  array2: Student[]
): Student[] {

  const result = [...array1];

  for (let i = 0; i < array2.length; i++) {

    const currentStudent = array2[i];

    const isExist = result.find(
      student => student.email === currentStudent.email
    );

    if (!isExist) {
      result.push(currentStudent);
    }
  }

  return result;
}

const array1: Student[] = [
  {
    name: "Student 1",
    email: "student1@mail.com"
  },
  {
    name: "Student 2",
    email: "student2@mail.com"
  }
];

const array2: Student[] = [
  {
    name: "Student 1",
    email: "student1@mail.com"
  },
  {
    name: "Student 3",
    email: "student3@mail.com"
  }
];

console.log(mergeStudents(array1, array2));


// 


console.log('Soal nomor 2');

function switchPropertyAndValue(
  arr: Record<string, string | number>[]
): Record<string, string>[] {
  return arr.map(obj => {
    const newObj: Record<string, string> = {};

    for (const [key, value] of Object.entries(obj)) {
      newObj[String(value)] = key;
    }

    return newObj;
  });
}

const input = [
  {
    name: "David",
    age: 20
  }
];

console.log(switchPropertyAndValue(input));


//
console.log('Soal nomor 3');

function factorial(n) {
    if ( n === 0 || n === 1) {
        return 1;

    }

    return n * factorial(n-1);
}

console.log(factorial(5));