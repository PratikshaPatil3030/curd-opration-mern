import express from 'express';
import { enquiryList, enquiryUpdate, enquuryDelete, inserdata, singleEnquiry } from '../../controller/web/usercontroller.js';

let enquiryRoute=express.Router();

enquiryRoute.post('/insert',inserdata);
enquiryRoute.get('/view',enquiryList);
enquiryRoute.put('/update/:id',enquiryUpdate);
enquiryRoute.delete('/delete/:id',enquuryDelete);
enquiryRoute.get('/single/:id',singleEnquiry);

export default enquiryRoute;