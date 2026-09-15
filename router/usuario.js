import express from "express"
import ControllerUsuario from "../controller/usuario.js"
import auth from "../middleware/auth.js"

const router = express.Router()
//crud-> Create, Read, Update, Delete 
router.post("/login", ControllerUsuario.Login)
//buscar todas
router.get("/buscar", auth, ControllerUsuario.Buscar)
// bucar um 
router.get("/detalhe/:id", ControllerUsuario.Detalhe)

//criar (carro com id, marca e ano)
router.post("/criar", ControllerUsuario.Criar)

//alterar
router.post("/alterar", ControllerUsuario.Alterar)

//delete 
router.post("/deletar", ControllerUsuario.Deletar)

export default router 