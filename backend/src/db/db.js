const mongoose = require('mongoose');
const dbUrl = process.env.MONGO_URI;
console.log(dbUrl);
if (!dbUrl) {
    console.error('Please provide a database URL in the .env file');
    process.exit(1);
}

function connectDB() {
    mongoose.connect(dbUrl)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.error('Error connecting to MongoDB', err);
        });
}

module.exports = connectDB;