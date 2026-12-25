import {registerUserService, loginUserService} from "../services/user.service.js";




const registerController = async(req, res,next) =>{
    try{
        const user = await registerUserService(req.body);
        return res.status(201).json({
            success: true,
            message: "User registed successfully",
            data: user
        })

    }catch(error){
        return next(error);
    }
}

const loginUserController = async(req, res,next) =>{
    try{
        const result = await loginUserService(req.body);
        return res.status(200).json({
            success: true,
            message: "login successful",
            data: result
        })
    }catch(error){
        return next(error);
    }
}

export {registerController, loginUserController};