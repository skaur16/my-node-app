const amount = 16

console.log(__dirname); //path to current directory
console.log(__filename); // file name
console.log(require); // function to include modules
console.log(module); // info about current module
console.log(process); // info about env where the program is being executed


//execute hello world after every 1 second..
// it repeatedly executes after every one second
// setInterval(() => {
//     console.log('hello world')
// }, 1000);


//execute hello world after 3 seconds only once
// setTimeout(() => {
//     console.log('hello world after 3 seconds')
// }, 3000);

console.log(`hey it's my first node app!!! and the amount is ${amount}`);