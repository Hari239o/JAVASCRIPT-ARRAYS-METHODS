let Name=["Rohit","Virat","Dhoni","Kl Rahul","Shreyas"]
console.log(Name) //acessing the array
console.log(Name.length) //length of the array
console.log(Name[0]) //acessing the first element of the array
console.log(Name[2]) //acessing the third element of the array
console.log(Name[4]) //acessing the fifth element of the array

//METHODS
//1. push() method
Name.push("Hardik") //adds the element at the end of the array
console.log(Name)

//2. pop() method
Name.pop() //removes the last element of the array
console.log(Name)

//3. unshift() method
Name.unshift("Shubman") //adds the element at the beginning of the array
console.log(Name)       

//4. shift() method
Name.shift() //removes the first element of the array
console.log(Name)   

//5. indexOf() method
console.log(Name.indexOf("Dhoni")) //returns the index of the element in the array
console.log(Name.indexOf("Rishabh")) //returns the index of the element in the array

//6. includes() method
console.log(Name.includes("Virat")) //returns true if the element is present in the array
console.log(Name.includes("Shubman")) //returns false if the element is not present in the array

//7. slice() method
let players = Name.slice(1,5) //returns a new array with the selected elements
console.log(players)
console.log(Name) //original array remains unchanged

//8. splice() method
Name.splice(2,1,"Suryakumar") //removes the element at the specified index and adds a new element
console.log(Name)
 
//9. sort() method
Name.sort() //sorts the elements of the array in alphabetical order
console.log(Name)

//10. reverse() method
Name.reverse() //reverses the order of the elements in the array
console.log(Name)

//11. join() method
let NameString = Name.join(", ") //joins the elements of the array into a string with a specified separator
console.log(NameString)

//12. split() method
let NameArray = NameString.split(", ") //splits the string into an array based on the specified separator
console.log(NameArray)

//13. concat() method
let morePlayers = ["Abhishiek","Bumrah"] //creating a new array
let allPlayers = Name.concat(morePlayers) //concatenating the two arrays
console.log(allPlayers)

