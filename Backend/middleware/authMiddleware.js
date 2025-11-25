import jwt from "jsonwebtoken";

export const verificarToken = (req,res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({msg: "Token não informado"});
    }

    const token = authHeader.split(" ")[1];

    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.usuarioId = decoded.id;1
        next();
    } catch (erro) {
        res.status(401).json({msg:"Token invalido"});
    }
};