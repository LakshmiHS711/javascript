//Promise :JS function/object that will either resolve or reject the operation
//syntax: new Promise((resolve, reject))
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let isResponse = true;
      if (isResponse) {
        resolve("i am fetching the data");
      } else {
        reject("Fetching the data failed");
      }
    }, 4000);
  });
}

function arrangeData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("i am arranging the data");
    }, 3000);
  });
}

function displayData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("i am displaying  the data");
    }, 2000);
  });
}

fetchData()
  .then((message) => {
    console.log(message);
    return arrangeData();
  })
  .then((message) => {
    console.log(message);
    return displayData();
  })
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
