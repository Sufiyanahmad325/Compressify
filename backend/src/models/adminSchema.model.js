import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const adminSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:8,
        select:false
    }
},{timestamps:true})


adminSchema.pre('save' ,async function(){
    if(!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password , 12 )
})

adminSchema.methods.comparePassword =async function (entredPassword){
    return await bcrypt.compare(entredPassword , this.password)
}


const Admin = mongoose.model('Admin' , adminSchema)

export default Admin;