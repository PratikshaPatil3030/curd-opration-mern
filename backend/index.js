import express from 'express';
import mongoose from 'mongoose';
import enquiryRoute from './App/route/web/enquiryroute.js';
import cors from 'cors';


let app=express();
app.use(cors());
let port=2000;
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/server').then(()=>{
    console.log("conected successfully....");

    app.listen(port,()=>console.log(`server is runnong on port${port}`));
})

app.use('/api',enquiryRoute);


