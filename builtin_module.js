const path = require('path'); //built in module avail in node js official site
var pathObj = path.parse(__filename);
console.log(pathObj);

const os = require('os');
var totalMem = os.totalmem();
var freeMem = os.freemem();
console.log('Total Memory: '+os.totalmem);
console.log(`Free Memory: ${freeMem}`); //ES6

const fs = require('fs');
var files = fs.readdirSync('./'); //sync
fs.readdir('./',function(err,files){ //Async
    if(err)console.log('Error',err);
    else console.log('Files',files);
})
console.log(files);
