import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: "localhost",      
    user: "root",       
    password: "FoodHub", 
    database: "crud_sim",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export default pool;
