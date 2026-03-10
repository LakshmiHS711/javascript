function addMoney() {
  setTimeout(() => {
    console.log("adding the money");
  }, 3000); //assynchronous programming
}
function showBalance() {
  console.log("Showing balance after adding");
}
addMoney();
showBalance();
//callback,promise - to handle assynchronous programming techniques
