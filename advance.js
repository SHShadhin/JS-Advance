// usecase var,let,const ;

console.log(name)
var name = 'Shadhin' // var er khetre variable initialize howar agei name print hoye jacce.


// console.log(friend)
let friend = 'Limon'; // let er khtre error dibe

// console.log(country)
const country = 'Bangladesh'// const er khetreo error dibe

// let, const er khetre error deyar karon variable initialize howar ager console hocce. jar jonno variable ke access korte parce na.


// difference between let and const
// let amra use kori sei khetre jeitar maan or value amra pore assign kore change korte chai.

let players = 'Rahim';
players = 'Ashik' // eikhane players er ager maan 'Rahim' theke 'Ashik' kora hoise.
console.log(players);

let number = 25;
console.log(number)
number = 50; // eikhane number er maan 25 theke 50 kora hoise.
console.log(number);



// const use kori sei khetre jeitar maan or value amra kokhonoi change korte chai na.

const id = 4532;
// id = 1122;// type error cz variable const 
console.log(id)



const mens = { name: 'Shadhin', age: '27', home: 'kashinathpur' }
mens.name = 'Nahin' // eitar khetre kintu ami variable er maan sob change korci na just variable er ekta propertyr value change korci.
console.log(mens)

// mens = { name: 'Akash', age: '28', home: 'tangbari' } // eikhane jokhon variable kei change korte jacci tokhon kintu thiki error dekhacce.

const array = [34, 45];
array.push = 55; // eikhane kintu array er pura value ke change kora hocce na tai error nai.
console.log(array)

// array = [2, 3] // but eikhane ami jokhoni array er pura value takei change korte jacci tokhon kintu thiki error disse.

const newFriends = ['Nahin', 'Rahim', 'Siam'] 
for (let i = 0; newFriends.length > i; i++) {
  const name = newFriends[i];  
  console.log(name)
}