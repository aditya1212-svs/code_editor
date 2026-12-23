import {registerUserService, loginUserService} from "../services/user.service.js";




const registerController = async(req, res) =>{
    try{
        const user = await registerUserService(req.body);
        return res.status(201).json({
            success: true,
            message: "User registed successfully",
            data: user
        })

    }catch(error){
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

const loginUserController = async(req, res) =>{
    try{
        const result = await loginUserService(req.body);
        return res.status(200).json({
            success: true,
            message: "login successful",
            data: result
        })
    }catch(error){
        return res.status(401).json({
            success: false,
            message: "login failed",
            error: error.message
        })
    }
}

export {registerController, loginUserController};