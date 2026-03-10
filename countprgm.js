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