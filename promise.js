const wait = (ms) => new Promise((resolve, reject) => setTimeout(reject, ms));

function failureCallback(error) {
  console.error(`Error generating audio file: ${error}`);
}
const saySomething= (msg)=> console.log(msg);
wait(10 * 1000)
  .then(() => saySomething("10 seconds"))
  .catch(failureCallback);

// console.log("df");
function doSomething() {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Other things to do before completion of the promise
      console.log("Did something");
      // The fulfillment value of the promise
      resolve("https://example.com/");
    }, 200);
  });
}

// let value = 1;
// doSomething(() => {
//   value = 2;
// });
// console.log(value); // 1 or 2?


Promise.resolve().then(() => console.log(2));
console.log(1);


// const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// wait(0).then(() => console.log(4));
Promise.resolve().then(() => console.log(2)).then(() => console.log(3));
console.log(1); // 1, 2, 3, 4


//Task queues vs. microtasks

const promise = new Promise((resolve, reject) => {
  console.log("Promise callback");
  resolve();
}).then((result) => {
  console.log("Promise callback (.then)");
});

setTimeout(() => {
  console.log("event-loop cycle: Promise (fulfilled)", promise);
}, 0);

console.log("Promise (pending)", promise);
