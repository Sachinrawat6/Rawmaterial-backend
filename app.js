require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./db/connectDB");
const globalErrorHandler = require("./middlewares/globalErrorHandler");
const stockRoutes = require("./routes/stockRoute");
const styleRoutes = require("./routes/styleRoute");
const userRoutes = require("./routes/userRoute");
const app = express();

const PORT = process.env.PORT || 5000;

// global middlewares 
app.use(express.json());
app.use(cors({
     origin: "http://localhost:5173", // your frontend origin
  credentials: true   
}
));
app.use(cookieParser());
app.use(express.urlencoded({extended:true}))



// route middlewares setting
app.use("/api/v1/users",userRoutes);
app.use("/api/v1/stock",stockRoutes);
app.use("/api/v1/style-details",styleRoutes);


// start server 
connectDB().then(()=>{
    app.listen(PORT,()=>{
    console.log(`The server is running on ${PORT} number.`)
})
})

app.use(globalErrorHandler)


// DB_CONFIG = {
//     'host': 'localhost',
//     'user': 'postgres',
//     'password': 'testPassword',
//     'dbname': 'qurvii',
//     'port': 5432
// }
