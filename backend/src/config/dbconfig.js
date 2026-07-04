const mongoose = require('mongoose');
require('dotenv').config();

exports.connectDB = async () => {
    try {
        console.log("MONGO_URI =", process.env.MONGO_URI);

        await mongoose.connect(process.env.MONGO_URI);

        console.log(`The DB is connected with the url ${mongoose.connection.host}`.cyan.underline);
    }
    catch (error) {
        console.log("DATABASE ERROR:");
        console.log(error.message);
        console.log(error.name);
    }
}