const mongoose=require('mongoose')

const passwordSchema=new mongoose.Schema({
id:{
    type:String
},
siteName:{
    type:String
},
username:{
    type:String
},
password:{
    type:String
}
})
module.exports = mongoose.model("Password", passwordSchema)