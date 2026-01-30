import mysql2 from 'mysql2/promise';

export const pool = mysql2.createPool({
    host:'localhost',
    user: 'root',
    password: 'root',
    database: 'shopleft_database',
    
});

// confirm connection is correct
// async function testConnection(){
//     try{
//         const connection = await pool.getConnection();
//         console.log('connected to mysql');
//         connection.release();

//         const [rows] = await pool.query('SELECT 1 + 1 AS result');
//         console.log('test query:', rows[0].result);
//     }catch(error){
//         console.error('cannot connect to database',error.message);
//     }
// }

// testConnection();

const getAllUsers = async () =>{
    const [rows, fields] = await pool.query("SELECT * FROM users");
    console.log('Users: ',rows);

    return rows;
};

const getAllProducts = async () =>{
    const [rows, fields] = await pool.query("SELECT * FROM products");
    console.log('Products: ',rows);

    return rows;
};

const deleteProduct = async (productCode) =>{
    const [result] = await pool.query("DELETE FROM products WHERE product_code = ?",[productCode]);
    console.log(`Deleted product: ${productCode}`);
    return result;
};

const addProduct = async (productCode,productName,productPrice,productQuantity) =>{
    const [result] = await pool.query("INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)",[productCode,productName,productPrice,productQuantity]);
    console.log(`Added product: ${productName} (code = ${productCode}) R${productPrice} (x ${productQuantity})`);
    return result;
};

const updateProduct = async (productCode,productName,productPrice,productQuantity) =>{
    const [result] = await pool.query("UPDATE products SET product_name = ?, product_price = ?, product_quantity =? WHERE product_code = ?",[productName,productPrice,productQuantity,productCode]);
    console.log(`Updated product: ${productName} (code = ${productCode}) R${productPrice} (x ${productQuantity})`);
    return result;
};


// getAllUsers();
// getAllProducts();
// deleteProduct('baro1')
// addProduct('eggs1', 'Eggs',57.99, 3)
// addProduct('bread1', 'Bread',24.99, 15)
// updateProduct('bread1', 'Bread',24.99, 30);