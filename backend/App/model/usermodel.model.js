import mongoose from "mongoose";

const Schema = mongoose.Schema;

const userEnquiryModel = new Schema({
  name: {
    type: String,
    required: true,  // ✅ Corrected from 'require' to 'required'
  },
  email: {
    type: String,
    required: true,
    unique: true     // ✅ Corrected from 'eunique' to 'unique'
  },
  message: {
    type: String,
    required: true
  }
});

const enquiryModel = mongoose.model('Enquiry', userEnquiryModel);

export default enquiryModel;
