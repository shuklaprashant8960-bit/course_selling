const {Router} = require("express");

const express = require ("express")
const jwt = require('jsonwebtoken');
const ADMIN_JWT_SECRET = "youlovekiarasomuch"


const adminRouter = Router();
const {z} = require("zod");
const bcrypt = require("bcrypt");
const {adminModel} = require("../db")
const { adminAuth } = require("./auth");


//use bcrypt, zod

adminRouter.post("/signup", async function(req, res){
    const requiredBody = z.object({
            email: z.string(),
            firstName: z.string(),
            lastName: z.string(),
            password: z.string().min(5).max(20)
        })
        // const parsedData = requiredBody.parse(req.body)
        const parsedDataWithSuccess = requiredBody.safeParse(req.body)
    
        if(!parsedDataWithSuccess.success){
            return res.status(400).json({
                message: "Incorrect Format MR. Admin"
            })
    
        }
    
    
    
        const {email, password, firstName, lastName} = req.body;
         
        //add zod validation and hash the password [bcrypt]
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            await adminModel.create({
            email: email,
            password: hashedPassword,
            firstName: firstName,
            lastName: lastName 
        })
        res.json({
        
            message: "signup succeded"
        })
    }
    catch(error){
        console.log(error);
        res.send("failed")
    }
        
    
    })


adminRouter.post("/signin", async function(req, res){
    const{email, password} = req.body;
        const user = await adminModel.findOne({
            email: email,
        })
        if(!user){
            res.send("User not in db mr Admin")
            return
    
        }
        const passwordMatch = bcrypt.compare(password, user.password)
        if(passwordMatch){
            const token =jwt.sign({
                id: user._id.toString()
    
            }, ADMIN_JWT_SECRET)
            
            res.json({
                message: "You are signed in mr admin",
                token
            })
            // const token = //Use token
            // id: user._id
        }
        else{
            res.send("No user found")
        }
    })
    
   

adminRouter.post("/course", adminAuth, function( req, res){
    res.json({
        message: "Admin wanna access course"
    })

})

adminRouter.put("/course", function(req, res){

})

adminRouter.get("/course/bulk", function(req, res){

})


module.exports = {
    adminRouter: adminRouter
}