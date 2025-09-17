import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import airoutes from "./Routes/routes.js";

dotenv.config();

const app=express();

app.use(express.json());

app.use(cors());

app.use('/ai',airoutes);

app.use((req, res, next) => {
  console.log("BODY:", req.body);
  next();
});



app.listen(process.env.PORT||3001,()=>{
    console.log(`server is start at port:${process.env.PORT}`
    );
     
    // console.log("API KEY:", process.env.GEMINI_API_KEY);

})
