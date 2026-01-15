const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()


const authMiddelWare = (req,res,next) =>{
    const token = req.headers.token || req.headers.authorization 
    jwt.verify(token,process.env.ACCESS_TOKEN,function(err,user){
        if(err){
            return res.status(404).json({
                message:"the authemtication",
                status:"err"
            })
        }
        
        if(user?.isAdmin){
            next()
        }
        else{
            return res.status(404).json({
                message:"the authemtication",
                status:"err"
            })
        }

    })
}

const auth_User_MiddleWare = (req,res,next) =>{
    console.log('accessp_tokne',req.headers.token)
    const token = req.headers.token
    if(!token){
        return res.status(401).json({
            message:"token khong ton tai"
        })
    }
    console.log('access_token',token)
    jwt.verify(token,process.env.ACCESS_TOKEN,function(err,user){
        if (err) {
            console.log('err token :', err)
            if (err.name === "TokenExpiredError") {
                return res.status(401).json({ message: "Token da het han" })
            }
            if (err.name === "JsonWebTokenError") {
                return res.status(401).json({ message: "Token khong hop le" })
            }
            return res.status(401).json({ message: "Loi xac thuc token" })
            
        }

        req.user = user
        next()
    })
}

module.exports = {
    authMiddelWare,
    auth_User_MiddleWare
}

