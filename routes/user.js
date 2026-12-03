const express = require ("express")
const userRouter = express.Router();
const {userModel} = require("../db")
const bcrypt = require("bcrypt");
const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET;
const {z} = require("zod");
const { userAuth } = require("./auth");


userRouter.post("/signup", async function(req, res){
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
            message: "Incorrect Format"
        })

    }



    const {email, password, firstName, lastName} = req.body;
     
    //add zod validation and hash the password [bcrypt]
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await userModel.create({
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

userRouter.post("/signin", async function(req, res){
    const{email, password} = req.body;
    const user = await userModel.findOne({
        email: email,
    })
    if(!user){
        res.send("User not in db")
        return

    }
    const passwordMatch = bcrypt.compare(password, user.password)
    if(passwordMatch){
        const token =jwt.sign({
            id: user._id.toString()

        }, JWT_SECRET)
        res.json({
            message: "You are signed in",
            token
        })
        // const token = //Use token
        // id: user._id
    }
    else{
        res.send("No user found")
    }
})



userRouter.get("/purchases", function(req, res){

})

module.exports = {
    userRouter: userRouter
}