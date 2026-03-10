//callback: passing function as a argument to anther function to handle assynchronous operations
//1 Fetch the data
//2 Arrange the data
//3 Display the data

function fetchData(callback) {
  setTimeout(() => {
    console.log("i am fetching the data");
    callback();
  }, 4000);
}

function arrangeData(callback) {
  setTimeout(() => {
    console.log("i am arranging the data");
    callback();
  }, 3000);
}

function displayData() {
  setTimeout(() => {
    console.log("i am displaying the data");
  }, 2000);
}

//callback
fetchData(() => {
  arrangeData(() => {
    displayData();
  });
});
// arrangeData();
// displayData();

//callback hell
// to avoid multiple functions(callback hell) -Promise is introduced
