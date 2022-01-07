//(function(exports,require,module,__filename,__filename){  // Node prove global object


console.log(__filename); //directly we can use
console.log(__dirname);

var url ="https://app.netlify.com/";
const EventEmitter = require('events'); // its a class not object

class Logger extends EventEmitter {
    log(message){
        console.log(message);
        //Raise an event
        this.emit('messageLogged',{id:1,url:'http://'});
    }
}

//module.exports.log=log;
//module.exports.endPoint=url;

//explore single function
//module.exports=log;
module.exports = Logger;
//})