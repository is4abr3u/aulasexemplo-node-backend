import express from "express"
import ControllerCarro from "../controller/carro.js"

const router = express.Router()
//crud-> Create, Read, Update, Delete 

//buscar todas
router.get("/buscar",  ControllerCarro.Buscar)

// bucar um 
router.get("/detalhe/:id", ControllerCarro.Detalhe)

//criar (carro com id, marca e ano)
router.post("/criar", ControllerCarro.Criar)

//alterar
router.post("/alterar", ControllerCarro.Alterar)

//delete 
router.post("/deletar", ControllerCarro.Deletar)

export default router 