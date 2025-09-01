import app from "./app.js";
import dotenv from "dotenv";
import { __dirname } from "./app.js";
import mongoose from "mongoose";


dotenv.config({path: `${__dirname}/config.env`})
const port = process.env.PORT || 1080


console.log(process.env.DATA_BASE)

mongoose.connect(process.env.DATA_BASE).then(()=>{
    console.log('data base connected successfully')
}).catch((error)=>{
    console.log('Data Base Connection Failed ' , error)
})
app.listen(1080, () => {
  console.log("server is running like a horse");
});
