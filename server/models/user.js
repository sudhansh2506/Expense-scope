import mongoose from "mongoose";
//define the schema (structure for user collection )

const userschema=new mongoose.Schema(
{
    name:{
        type:String,
        required: true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        unique:true, // no two users with same email
        lowercase:true,
    },
    password:{
        type:String,
        required:true,
        minlength:6,
    },

   
    subscriptionType: {
      type: String,
      enum: ["free", "premium", "pro"], // only these values allowed
      default: "free",
    },
    subscriptionStart: {
      type: Date,
    },
    subscriptionEnd: {
      type: Date,
    },
    isActiveSubscription: {
      type: Boolean,
      default: false,
    },

},
{timestamp:true}




);

//create a model from schema
const user=mongoose.model("user",userschema); //user wriiten inside the literals tells how the model is named in database it will be stored in lowercase and in plural form

export default user;
