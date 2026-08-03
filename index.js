import express from 'express'
// server ou app

const app = express()

app.use(express.json())

app.post('/api/v1/somar', (req, res) => {
    const { num1, num2 } = req.body
    const resultado = Number(num1) + Number(num2)
   
    res.status(200).send({ message: resultado })
})
 
//salário
app.post('/api/v1/salario', (req, res) => {
    const { valor_hora, horas_trabalhadas } = req.body
    const resultado = Number(valor_hora) * Number(horas_trabalhadas)
   
    res.status(200).send({ message: resultado })
})
 
// peso
app.post('/api/v1/peso', (req, res) => {
    const { peso1, peso2, peso3, peso4, peso5 } = req.body
    const soma = Number(peso1) + Number(peso2) + Number(peso3) + Number(peso4) + Number(peso5)
    const resultado = soma / 5
   
    res.status(200).send({ message: resultado })
})
 
//Celsius
app.post('/api/v1/celsius', (req, res) => {
    const { celsius } = req.body
    const resultado = (9 * Number(celsius) + 160) / 5
   
    res.status(200).send({ message: resultado })
})
 
//Milhas
app.post('/api/v1/milhas', (req, res) => {
    const { milhas } = req.body
    const resultado = Number(milhas) * 1.60934
   
    res.status(200).send({ message: resultado })
})
 
//segundos 
app.post('/api/v1/segundos', (req, res) => {
    const { segundos } = req.body
    const totalSegundos = Number(segundos)
   
    const horas = Math.floor(totalSegundos / 3600)
    const resto = totalSegundos % 3600
    const minutos = Math.floor(resto / 60)
    const segundosFinais = resto % 60
   
    const resultado = `${horas}h ${minutos}m ${segundosFinais}s`
   
    res.status(200).send({ message: resultado })
})


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})

