import { getDataFromToken } from "@/helpers/getDataFromToken";

import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connect } from "@/dbconfig/dbConfig";
import { get } from "http";


connect();

export async function GET(request:NextRequest){
    try {
        const userID = await getDataFromToken(request);
        const user = await User.findOne({_id:userID}).select('-password');

        return NextResponse.json({
            message: 'User fetched successfully',
            data : user
        }, {status: 200});

    } catch (error:any) {
        return NextResponse.json({message: error.message}, {status: 500});
    }
}