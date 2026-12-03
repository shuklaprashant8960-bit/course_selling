// const { default: mongoose } = require("mongoose");
const mongoose = require ("mongoose");
mongoose.connect("mongodb+srv://shuklaprashant8960_db_user:Orw1Zn6uxmqLlZPZ@cluster0.bgfifkc.mongodb.net/course_selling")

const schema =mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;


const userSchema = new schema({
    email: { type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String


})

const adminSchema = schema({
      email: { type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String

})

const courseSchema = schema({
    title: String,
    description: String, 
    price: Number,
    imageUrl: String,
    creatorId: ObjectId

})

const purchaseSchema = schema({
    userID: ObjectId,
    courseId: ObjectId
    
})


const userModel = mongoose.model("user", userSchema)
const adminModel= mongoose.model("admin", adminSchema)
const courseModel= mongoose.model("course", courseSchema)
const purchaseModel= mongoose.model("purchase", purchaseSchema)

module.exports = {
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}