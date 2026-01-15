const jwt = require("jsonwebtoken")
require('dotenv').config()

const generalAccessToken = async(payload) =>{
    const AccessToken = jwt.sign({
        ...payload
    },process.env.ACCESS_TOKEN,{expiresIn:'10m'})

    return AccessToken
}
const generalRefreshToken = async(payload) =>{
    const RefreshToken = jwt.sign({
        ...payload
    },process.env.REFRESH_TOKEN,{expiresIn:'365d'})

    return RefreshToken
}

const refreshToken = (token) =>{
    return new Promise (async(resolve,reject)=>{
        try{
            if(!token){
                return resolve({
                    message:"khong co refesh token de refresh"
                })
            }
            jwt.verify(token,process.env.REFRESH_TOKEN,async(err,user)=>{
                if(err){
                    return resolve({
                        status:"err",
                        message:"the authemtication ",
                        data:err
                    })
                }
                console.log('user',user)
                const {payload} = user
                const access_token = await generalAccessToken({
                    id:payload?.id,
                    isAdmin:payload?.isAdmin
                })
                console.log('new access_token',access_token)
                return resolve({
                    message:"thanh cong refrsh token",
                    status:"Ok",
                    access_token:access_token
                })
            })
            
        }
        catch(e){
            reject(e)
        }
    })
}

module.exports ={
    generalAccessToken,
    generalRefreshToken,
    refreshToken


}



