function sayHello(name){
    console.log(name);
}
sayHello('tr');


// module use in other
const logger = require('./logger');
console.log(logger);
logger.log('message');
//use single fun
// const log = require('./logger');
// log('message');