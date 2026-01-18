import nodemailer from 'nodemailer';
import User from '@/models/userModel';
import bcrypt from 'bcryptjs';
import { formToJSON } from 'axios';

export const sendEmail = async({email,emailType,userId} : any) =>{
    try {
        const hashedToken = await bcrypt.hash(userId.toString(),10)

        if(emailType === "VERIFY"){
            await User.findByIdAndUpdate(userId,
            {verifyToken:hashedToken,verifyTokenExpiry:Date.now() + 3600000})
        }else if(emailType === "RESET"){
            await User.findByIdAndUpdate(userId,
            {forgotPasswordToken:hashedToken,forgotPasswordTokenExpiry:Date.now() + 3600000})
        }

        var transport =nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
            user: "f67ac3a66f2c98",
            pass: "7644d73c1addf2"
            }
        })

        const mailOptions = {
            form: 'foraiuseonly369@gmail.com',
            to : email,
            subject : emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html : `<p>Click <a href="${process.env.DOMAIN}/verify/${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy paste this link in your browser: ${process.env.DOMAIN}/${emailType === "VERIFY" ? "verify" : "reset-password"}/${hashedToken}
            </p>`
        }

        const mailresponse = await transport.sendMail(mailOptions);
        return mailresponse;

    } catch (error:any) {
       throw new Error(error.message) 
    }
}

    
    