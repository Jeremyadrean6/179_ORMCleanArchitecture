const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database connection has been established successfully.');
    
        await db.sequelize.sync({ alter: true });
        console.log('Database synchronized successfully.');

    } catch (err) {
        console.error('Database connection failed:', err.message);
        throw err;
    }
}

module.exports = connectDatabase;