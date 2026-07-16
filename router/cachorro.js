import express from 'express'

const router = express.Router()
{
router.use(express.json())
//somar 
router.post("/api/v1/somar", (req, res) => {

const { num1, num2 } = req.query
const resultado = Number(num1) + Number(num2)

res.status(200).send({ message: resultado })

})



}