// class is blueprint of an object
// constructor  are used to initialize the data
//this-refers to obj context
class Mobiles {
  constructor(brand, color) {
    this.brand = brand;
    this.color = color;
  }
}
// instance of a class is created using new keyword
let data = new Mobiles("redmi", "black");
let data2 = new Mobiles("samsung", "blue");
console.log(data);
console.log(data2);
