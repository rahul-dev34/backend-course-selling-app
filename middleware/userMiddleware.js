const jwt =require('jsonwebtoken')
const SECRET_KEY = 'rahulthe billionaire'

 function userMiddleware(req,res,next){
    const token = req.headers.authorization ;
    if(!token){
        return res.status(401).send('token nhi h')
    }
    const actualToken = token.split(' ')[1]
    const decoded = jwt.verify(actualToken,SECRET_KEY)
    req.user=decoded
    next()
}

module.exports=userMiddleware