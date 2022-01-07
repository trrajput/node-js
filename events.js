const EventEmitter = require('events'); // its a class not object
const emitter = new EventEmitter(); //object

//Register a Listener
// emitter.on('messageLogged',(arg) => { // ES6 define
//     console.log('Listener Called',arg);
// })
//Raise an event
//emitter.emit('messageLogged',{id:1,url:'http://'});

//Events With class end object
const Logger = require('./logger'); // its a class
const logger = new Logger(); // object of above class

//Register a Listener
logger.on('messageLogged',(arg) => { // ES6 define
         console.log('Listener Called',arg);
    });
logger.log('message');