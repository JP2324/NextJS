import {connect} from '@/dbconfig/dbConfig'
import {NextResponse,NextRequest} from "next/server";
import User from "@/models/userModel";

connect();

export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json();
        const {token} = reqBody;
        console.log("Token received:", token);

        const user = await User.findOne({verifyToken:token,verifyTokenExpiry:{$gt:Date.now()}})

        if(!user){
            return NextResponse.json({message:"Invalid or expired token"},{status:400})
        }
        console.log("User found:", user);

        user.isVerified = true;
        user.verifyToken = undefined; // Clear the token after verification
        user.verifyTokenExpiry = undefined; // Clear the expiry after verification
        await user.save();

        

        return NextResponse.json({message:"Email verified successfully"},{status:200})

    } catch (error:any) {
        return NextResponse.json({message:error.message},{status:500})
    }
}