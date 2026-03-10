//encapsulation- hiding the data from direct access
class Bank {
  //#- to create private variable in js
  #balance;
  constructor(balance) {
    this.#balance = balance;
  }
  getBalance() {
    return this.#balance;
  }
  setBalance(value) {
    this.#balance = value;
  }
}
let value = new Bank("10000");
console.log(value.getBalance());
value.setBalance(20000);
console.log(value.getBalance());
