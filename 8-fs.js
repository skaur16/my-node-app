//const fs = require('fs');

//const {a,b} = require('fs');

// console.log(a);
// console.log(b);
//these return undefined because fs is basically a collection of methods 
// and properties and a and b are non of them.
//However, const {readFileSync, writeFileSync} = require('fs'); this statement 
// means extract these functions out of the fs and store them in these 
// variables. This means that the variables have to be the same name as of the
//  functions available in the collection

const {readFileSync, writeFileSync, read} = require('fs');

const first = readFileSync('./content/subfolder/test.txt', 'utf8');

console.log(first);

writeFileSync('./content/subfolder/new.txt', 'I am Sharan', {flag: 'a'});
//flag has four argument types and it decides how to open the file
// w - (default) - creates file if not exists and overwrites if exists
// a - append to the existing file (if any)
// wx - writes only if the file doesnt exist
// ax - appends only if the file doesnt exist

//console.log(fs);


//Asynchronous way of reading and writing files

const {readFile, writeFile} = require('fs');

readFile('./content/subfolder/test.txt',
     'utf8', 
     (err, result) => {
         if (err) {
             console.log(err);
             return;
         }
         const first = result;

         readFile('./content/subfolder/new.txt',
          'utf8', 
          (err, result) => {
                if (err) {
                    console.log(err);
                    return;
                }
                const second = result;
                
                writeFile('./content/subfolder/result-async.txt',
                 `Here is the result : ${first}, ${second}`, 
                 (err) => {
                        if (err) {
                            console.log(err);
                            return;
                        }
                        console.log('done with this task');
                 })
          })
     });  

     console.log('Done with synchronous and aynchronous tasks');
     console.log('Starting the next one');

     


