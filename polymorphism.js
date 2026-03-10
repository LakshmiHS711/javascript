//plymorphism -different forms o function

class Animal {
  speak() {
    console.log("Animal");
  }
}
class Cat extends Animal {
  speak() {
    console.log("meow");
  }
}
class Dog extends Animal {
  speak() {
    console.log("bow bow");
  }
}

let cat = new Cat();
console.log(cat.speak());

let dog = new Dog();
console.log(dog.speak());
