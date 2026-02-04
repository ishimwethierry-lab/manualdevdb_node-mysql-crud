const { Results } = require('express-validator');
const connection = require('./db');

connection.query('SELECT 1+1 AS solution',(err,results)=>{
    if(err){
        console.error(err);
        return;
    }
    console.log('Test result:',results[0].solution);
});
connection.end();