import {prisma} from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"


const registerUserService = async(userData) =>{
    const {name, email, password} = userData;

        const existingUser = await prisma.user.findUnique({
            where:{
                email: email
            }
        })
        if(existingUser){
            throw new Error("User already exists");

        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await prisma.user.create({
            data:{
                    name: name,
                    email: email,
                    password: hashedPassword
            }
        })
        return {
            id: user._id,
            name: user.name,
            email: user.email
        }

}

const loginUserService = async(userData) =>{
    const {email,password} = userData;

    const user = await prisma.user.findUnique({
        where:{
            email: email
        }
    })
    if(!user){
        throw new Error("Invalid email or password");
    }
   const isMatch = await bcrypt.compare( password, user.password);

   if(!isMatch){
    throw new Error("Invalid email or password");

   }

   const token = jwt.sign(
    {id: user.id,name:user.name},
    process.env.JWT_SECRET,
    {expiresIn: "1d"}
   );
   return {
    token,
    user:{
        id: user.id,
        name:user.name,
        email: user.email
    }
   };
};

export {registerUserService, loginUserService};