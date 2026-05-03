const { Sequelize } = require('sequelize');
const user = "admin";
const pass = "admin";
const dbname = "postgres";

const ngrokDir = "tcp://4.tcp.ngrok.io:27255";
const hostDir =  ngrokDir.slice(6,20);
const dbPort= Number(ngrokDir.slice(21));


const sequelize = new Sequelize(dbname, user, pass, {
    host: hostDir,
    port: dbPort,
    dialect: 'postgres'
});

async function test(){
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

module.exports = { sequelize, test };
