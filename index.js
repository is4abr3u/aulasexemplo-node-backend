import express from 'express'
// server ou app

const app = express()

app.get ("/api/v1/somar", (req, res) => {
    console.log(req.query)
const num1 = Number (req.query.num1)
const num2 = Number (req.query.num2)
const resultado = num1 + num2

    res.send ({ resultado})
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})

