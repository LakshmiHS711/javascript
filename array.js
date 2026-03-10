let string="Bangalore";
console.log(string.split(""));
//array is non primitive data types
//array is collection of data , stored in elements
let data =[1,2,3,4,5];
console.log(data.length);
console.log(data[4]);

for(let i=0;i<data.length;i++)
{
    console.log("i am prnting array",data[i]);
}
//push to add element 
data.push(6);
console.log(data);
//pop to remove element
data.pop()
console.log(data);

//sort
console.log(data.sort());
// reverse
console.log(data.reverse());


//shift and unshift
//shift removes the first element
data.shift();
console.log(data);

// unshift add element at first
data.unshift(12);
console.log(data);

let data1=["orange", "black","blue","red","green"];
data1.push("violet");//adds violet at last
console.log(data1);
data1.shift();// removes first element
console.log(data1);
data1.unshift("blue");//adds the first element


console.log(data1);

//program to find occurence of "a" in word"Bangalore"
function countA(value) {
  let count = 0; 
  
  
  let characters = value.split(""); 

  for (let i = 0; i < characters.length; i++) {
    if (characters[i] === 'a') {
      count++;
    }
  }
  
  return count; 
}


let result = countA("Bangalore");

console.log(result); 


// pgm to find whether a word is palindrome or not 
function checkPalindrome(word) {
  let original = word.trim();
  let reversedWord = word.trim().split("").reverse().join("");

  
  if (word == reversedWord) {
    return true; // It is a palindrome
  } else {
    return false; // It is not a palindrome
  }
}


let word = "madam";
console.log(checkPalindrome(word));

// assignment
// find the longest word in sentence "I am attending interviews in Besant"