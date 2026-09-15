import jwt from 'jsonwebtoken'

const segredo = "is4Abr3u" // segredo erve para codificar e decodificar o jwt

export default async function authMiddleware(req, res, next){
    console.log("AAAAAAAAAAAAQUI")
    try {
        //verficar se o JWT é valido para a requisão
        const token = req.headers['authorization']

        console.log(token)
        if(!token){
            throw new Error()
        }

        //nao da p decodificar um token sem login
        const decoded =jwt.verify(token, segredo)

        console.log(decoded)
        next()

    } catch(error) {
        res.send(403).send({
            message: "Usuário ou senha invalido"
        })
    }
}