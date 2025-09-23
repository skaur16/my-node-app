const path = require('path');

console.log(path);
console.log(path.sep);

const filepath = path.join('/content/','subfolder', 'test.txt');

console.log(filepath);

console.log(path.basename(filepath)); // gives the last part of the path

//to get the complete and absolute path, including the directory name
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolute);