//shared variables -- public
const name1 = "Sharan";
const name2 = "Sukh";
//not sharing Aman -- private
const name3 = "Aman";

module.exportsitems = ['item1', 'item2'];

const person = {
    name: 'bob',
}

module.exports.singlePerson = person;



console.log(module);

//using exports object to share variables
//module.exports = {name1, name2}