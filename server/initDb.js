import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const init = async () => {
    console.log(`Connecting to MySQL as ${process.env.DB_USER}...`);

    const dbConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'k@rthick1999K',
    };

    let connection;
    try {
        // Try connecting without database selected to create it
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to MySQL server.');

        try {
            await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'online_quiz'}`);
            console.log(`Database ${process.env.DB_NAME || 'online_quiz'} created or exists.`);
        } catch (err) {
            console.log(`Could not create database (might lack permission). Trying to use it directly...`);
        }

        await connection.query(`USE ${process.env.DB_NAME || 'online_quiz'}`);
        console.log(`Using database ${process.env.DB_NAME || 'online_quiz'}.`);

        console.log('Creating users table...');
        await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('admin', 'participant') DEFAULT 'participant',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Creating questions table...');
        await connection.query(`
      CREATE TABLE IF NOT EXISTS questions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        text TEXT NOT NULL,
        options JSON NOT NULL,
        correct_option_index INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Creating results table...');
        await connection.query(`
      CREATE TABLE IF NOT EXISTS results (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        score INT NOT NULL,
        total_questions INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

        console.log('Database tables initialized successfully');
    } catch (error) {
        console.error('Error initializing database:', error.message);
        console.log('---------------------------------------------------');
        console.log('PLEASE ENSURE THE DATABASE EXISTS AND USER HAS PERMISSIONS.');
        console.log('---------------------------------------------------');
        process.exit(1);
    } finally {
        if (connection) await connection.end();
    }
};

init();
