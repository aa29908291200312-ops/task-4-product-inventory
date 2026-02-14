require("dotenv").config();
const express=require("express");
const app=express();
const PORT=process.env.PORT ||3000 ;
app.use(express.json());

//dbconnection
const mongoose=require("mongoose");


const productRoutes = require("./routes/productroute");
app.use("/api", productRoutes);






async function dbconnection() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to database");
  } catch (error) {
    console.log(error);
    console.log("Database connection failed");
  }
}

dbconnection();


//listen
app.listen(PORT, ()=>{
    console.log(`server is running ${PORT}`)
});