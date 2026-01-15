const User = require("../models/userModel")
const JWT = require("./JwtService")
const bcrypt =require("bcrypt")

const createUser = (newUser)=>{
    return new Promise(async(resolve,reject)=>{

        const {email,password,confirmpassword} = newUser
        try{
            const create_new_User = await User.create({
                email,
                password,
                confirmpassword
            })
            if(create_new_User){
                return resolve({
                    status :"Ok",
                    message:'success',
                    data:create_new_User
                  })
            }
          
        }
        catch(e){
            reject(e)
        }
    })
}


const loginUser = (userLogin)=>{
    return new Promise(async(resolve,reject)=>{
        const {email,password} = userLogin

        try{

            const checkUser = await User.findOne({
                email:email
            })
            const isMatch = await password === checkUser.password
            if(checkUser === null){
                return resolve({
                    status:"OK",
                    message:"email khong ton tai"
                })

            }
            
            if (!isMatch){
                return resolve({
                    status:"err",
                    message:"mat khau dang nhap khong chinh xac"
                }
                )
            }
            const access_token = await JWT.generalAccessToken({
                id:checkUser._id,
                isAdmin:checkUser.isAdmin
            })

            const refresh_token = await JWT.generalRefreshToken({
                id:checkUser._id,
                isAdmin:checkUser.isAdmin
            })
            checkUser.refresh_token = refresh_token
            await checkUser.save()
            resolve({
                status :"Ok",
                message:'success',
                access_token:access_token,
                refresh_token: refresh_token,
                data:checkUser
                })

          
        }
        catch(e){
            reject(e)
        }
    })
}


const updateUser = (userID,data)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            const checkUser = await User.findOne({
                _id:userID
            })
            if (!checkUser){
                resolve({
                    status:'Ok',
                    message:"user is not define"
                    }
                )
            }
            const update_user = await User.findByIdAndUpdate(userID,data,{new:true})

            console.log("updated user",update_user)
            
            resolve({
                status :"Ok",
                message:'update user success',
                data:update_user
                })

          
        }
        catch(e){
            reject(e)
        }
    })
}

const deleteUser = (userID)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            const checkUser = await User.findOne({
                _id:userID
            })
            if (!checkUser){
                resolve({
                    status:'Ok',
                    message:"user is not define"
                    }
                )
            }
            const delete_user = await User.findByIdAndDelete(userID)
            
            resolve({
                status :"Ok",
                message:'success delete user ',
                data:delete_user
            
                })

          
        }
        catch(e){
            reject(e)
        }
    })
}


const deleteManyUser = (ids)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            const delete_many_user = await User.deleteMany({_id:{$in:ids}})
            if(delete_many_user){
                resolve({
                status :"Ok",
                message:'success delete user ',
                data:delete_many_user
                })
            }
            

          
        }
        catch(e){
            reject(e)
        }
    })
}




const getallUsers = ()=>{
    return new Promise(async(resolve,reject)=>{
        try{
            
            const getall_users = await User.find()
            
            resolve({
                status :"Ok",
                message:'success lay data nguoi dung ',
                data:getall_users
            
                })

          
        }
        catch(e){
            reject(e)
        }
    })
}

const getUser_Detail = (userID)=>{
    return new Promise(async(resolve,reject)=>
        {
        try{
            const checkUser = await User.findOne({
                _id:userID
            })
            console.log(checkUser)
            if(checkUser === null){
                resolve({
                    status:"Ok",
                    message:"the user is not define"
                })
            }
            resolve(checkUser)

        }
        catch(e){
            reject(e)
        }
    }
)
   
}



module.exports = {
    createUser,loginUser,updateUser,deleteUser,getallUsers,getUser_Detail,deleteManyUser
}