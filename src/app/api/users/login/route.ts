import {connect} from "@/dbconfig/dbConfig"
import User from "@/models/userModel"
import { NextRequest,NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { log } from "console"
import jwt from "jsonwebtoken"

connect()

export async function POST(request:NextRequest) {
    try {
        const reqBody = await request.json()
        const {email,password} = reqBody
        console.log(reqBody)

        //check if user exists
        const user =  await User.findOne({email})
        if(!user){
            return NextResponse.json({message:"User does not exist"},{status:404})
        }
        
        //compare password
        const isMatch = await bcrypt.compare(password , user.password)
        if(!isMatch){
            return NextResponse.json({message:"Invalid credentials"},{status:401})
        }
        
        // create token data 
        const tokenData = {
            id : user._id,
            name : user.name,
            email : user.email
        }
        //create token 
        const token  = await jwt.sign(tokenData , process.env.TOKEN_SECRET! , {expiresIn: '1d'})

        const response = NextResponse.json({
            message:"Login successful",
            success:true
        },{status:200})

        // set token in httpOnly cookie
        response.cookies.set('token', token, { httpOnly: true})

        return response;

    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}