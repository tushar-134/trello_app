function authmiddleware(req, res , next){
    const token = req.headers.token;
    
    const decodes = jwt.verify(token , "aftdfsklfjlasdfkldsajfklasdj");

    const userId = decodes.userId;
    if(userId){
        req.userId = userId;
        next();
    }else{
        res.status(403).json({
            message:"Token was incorrect"
        })
    }
}


module.exports = {
    authmiddleware :authmiddleware   
}