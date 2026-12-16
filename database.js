const mysql = require('mysql2');
// const fs = require('node:fs');
// const path = require('node:path');
// certifikaatti poistettu applikaatiosta, ei toimi ilman eikä kanssa
const myConnectionString = "mysql://netuser:netpass@localhost:3306/netdb";
const connection = mysql.createPool({
    uri: myConnectionString,
    /*
    ssl: {
        ca: fs.readFileSync(path.join(__dirname, 'server.crt')),
        rejectUnauthorized: true
    }
    */
});

module.exports = connection;

// ei yhteyttä