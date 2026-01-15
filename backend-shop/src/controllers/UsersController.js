const UserService = require("../services/UserService")
const JWTSerice = require("../services/JwtService");
const User = require("../models/userModel")
const createUser = async(req,res) =>{
    try{
        console.log(req.body)
        var reg = /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
     
        const {email,password,confirmpassword} = req.body
        const emailCheck = reg.test(email)
        if(!email || !password || !confirmpassword) {
            return res.status(400).json({
                status:'err',
                message:" thieu thong tin"
            })
        }  
        else if(!emailCheck){
            return res.status(400).json({
                status:'err',
                message:" email khong phu hop"
            })
        }

        else if (password !== confirmpassword){
            return res.status(400).json({
                status:'err',
                message:" mat khau khong trung lap"
            })
        }
        const create_result = await UserService.createUser(req.body)
        if(!create_result){
            return res.status(500).json({
                message:"khong ton tai du lieu trong data cua create user"
            })
        }
        return res.status(200).json({
            data: create_result,
            message:'thanh cong post du lieu'
        })
       
       
    }
    catch(e){
        console.error(e)
        return res.status(404).json({
            message:'loi o user controller - muc sign up',
            error:e.message
        })

    }
}

const loginUser = async(req,res) =>{
    try{
        console.log(req.body)
        var reg = /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
     
        const {email,password} = req.body
        const emailCheck = reg.test(email)
        if(!email || !password ){
            return res.status(400).json({
                status:'err',
                message:" thieu thong tin"
            })
        } 

        else if(!emailCheck){
            return res.status(400).json({
                status:'err',
                message:" email khong phu hop"
            })
        }

        const login_result = await UserService.loginUser(req.body)
        const {refresh_token,...newRespone} = login_result
        console.log('login res',login_result)
        res.cookie("refresh_token",refresh_token,{
           httpOnly:true,
           secure:false,
           sameSite:'strict',
           path:"/"

        })
        

        return res.status(200).json({
            data: newRespone,
        })
       
    }
    catch(e){
        return res.status(404).json({
            message:e
        })

    }
}

const updateUser = async(req,res) =>{
    try{
        const userID = req.params.id
        const data = req.body
        if(!userID){
            res.status(400).json({
                status:"err",
                message:"the user id is required"
            })
        }
        const update_result = await UserService.updateUser(userID,data)
        return res.status(200).json({
            data: update_result,
        })
       
    }
    catch(e){
        return res.status(404).json({
            message:e
        })

    }
}

const deleteUser = async(req,res) =>{
    try{
        const userID = req.params.id
        const token = req.headers
        console.log(token)
        if(!userID){
            res.status(400).json({
                status:"err",
                message:"the user id is required"
            })
        }
        const delete_result = await UserService.deleteUser(userID)
        return res.status(200).json({
            data: delete_result
        })
       
    }
    catch(e){
        return res.status(404).json({
            message:e
        })

    }
}

const deleteManyUser = async(req,res) =>{
    try{
        const {ids} = req.body
        if(!ids){
            res.status(400).json({
                status:"err",
                message:"the users id is required"
            })
        }
        const delete_result = await UserService.deleteManyUser(ids)
        return res.status(200).json({
            data: delete_result
        })
       
    }
    catch(e){
        return res.status(404).json({
            message:e
        })

    }
}

const logoutUser = async(req,res) =>{
    try{
        const refresh_token = req.cookies.refresh_token
        if(refresh_token){
            await User.findOneAndUpdate(
                {
                    refresh_token
                },{
                    refresh_token:null
                }
            )
        }
        res.clearCookie("refresh_token",{
            httpOnly:"true",
            secure:'true',
            sameSite:'lax'
        })
        return res.status(200).json({
            status:"Ok",
            message:"logout success"
        })
       
    }
    catch(e){
        return res.status(500).json({
            message:e
        })

    }
}

const getUsers = async(req,res) =>{
    try{
        const getall_result = await UserService.getallUsers()
        return res.status(200).json({
            data: getall_result
        })
       
    }
    catch(e){
        return res.status(404).json({
            message:e
        })

    }
}

const getUser_Detail = async(req,res) =>{
    try{
        const userID = req.params.id
        if (userID ===null){
            res.status(404).json({
                message:'the user id is requied '
            })
        }
        const getUser_detail = await UserService.getUser_Detail(userID)
        return res.status(200).json({
            message:'success lay user detail',
            data:getUser_detail
        })

    }
    catch(e){
        return res.status(404).json({
            message:e
        })

    }
}

    const refreshToken = async(req,res) =>{
    try{
        console.log('req.cookies',req.cookies)
        const token = req.cookies.refresh_token
        if (!token){
            return res.status(401).json({
                status:'err',
                message:'the token is requied '
            })
        }
        const refreshToken_result = await JWTSerice.refreshToken(token)
         if (refreshToken_result.status === "Ok") {
      return res.status(200).json({
        status: "Ok",
        message: 'Refresh token thành công',
        data: {
          access_token: refreshToken_result.access_token
        }
      })
    } else {
      return res.status(401).json({
        status: 'err',
        message: refreshToken_result.message || 'Refresh token không hợp lệ'
      })
    }

        }
        catch(e){
            return res.status(500).json({
                status:"err",
                message:e.message || 'server bi loi'
            })

        }
    }
module.exports = {
    createUser,
    loginUser,
    logoutUser,
    updateUser,
    deleteUser,
    deleteManyUser,
    getUsers,
    getUser_Detail,
    refreshToken

}

