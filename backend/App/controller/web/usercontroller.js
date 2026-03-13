import enquiryModel from "../../model/usermodel.model.js";

export let inserdata=(req,res)=>{
    let { name, email, message } = req.body;

    let modal = new enquiryModel({
        name: name,
        email: email,
        message: message
    });

    modal.save()
        .then(() => {
            res.send("data saved");
        })
        .catch((err) => {
            res.send({ status: 0, message: "error", error: err });
        });
}

export let enquiryList=async(req,res)=>{
    let data=await enquiryModel.find();

    res.json({data:data});
}

export let enquiryUpdate = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const { id } = req.params;

    const update = {
      name,
      email,
      message,
    };

    const updatedata = await enquiryModel.updateOne(
      { _id: id },
      { $set: update }
    );

    res.send({
      status: 1,
      message: "Enquiry updated successfully",
      result: updatedata,
    });
  } catch (error) {
    res.status(500).send({
      status: 0,
      message: "Failed to update enquiry",
      error: error.message,
    });
  }
};


export let enquuryDelete=async(req,res)=>{
    let id=req.params.id;
    let data=await enquiryModel.deleteOne({_id:id});

    res.send(data);
};


export let singleEnquiry=async(req,res)=>{
  let id=req.params.id;
  let data=await enquiryModel.findOne({_id:id});
  res.send(data);
}