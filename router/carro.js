import express from "express"
import carros from "../repository/carro.js"

const router = express.Router()

//buscar todas
router.get("/buscar", (req, res) => {
    res.send({ mensagem: carros })
})
// bucar um 
router.get("/detalhe/:id", (req, res) => {
    const id = req.params.id
// para cada carro = ao id que vc pesquisou ele retorna e salva, neste id
    const carro = carros.find(it => id === id)
    res.send({mensagem: carro})

})

//criar (carro com id, marca e ano)
router.post("/criar",(req, res) => {

    const { id, marca, ano } = req.body

    if(!id || !marca || !ano) {
        res.send({ menssagem: " Informe todos os dados" })
        return
    }

carros.push({ id, marca, ano })
        res.send({ menssagem: "Cadastro feito" })
 
})

//alterar
router.post("/alterar",  (req, res) => {})

//delete 
router.post("/deletar",  (req, res) => {
    const id = req.body.id 
    carros.splice(it => id === id, 1)
     res.send({ menssagem: "deletado" })
})

export default router 