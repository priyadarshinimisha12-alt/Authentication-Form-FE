require('dotenv').config({
    path: '.env'
})
require ("colors");
const { Connection } = require('mongoose');
const app = require("./src/app");
const connectDB = require("./src/config/dbconfig").connectDB;
connectDB();

const port = process.env.PORT || 4500;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`.red.underline);
});