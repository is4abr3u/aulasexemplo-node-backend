import express from 'express'
import cachorro from './router/cachorro.js'
//import bancoDeDados from './repository/index.js'
// server ou app

//buscar - get /api/pessoa/:id
//buscar - get /api/pessoa
//buscar - get /api/alterar/:id
//buscar - get /api/deletar/:id 
//buscar - get /api/pessoas


//HTTP- POST, GET, PUT, DELETE
//CRUD- Create, Read, Update and Delete
// app.get ("/api/pessoa/:id", (req, res) => {
//     const id = req.params.id
//     res.send ({ message: id})
// })
// app.get ("/api/pessoa/:id", (req, res) => {
//     const id = req.params.id
//     const pessoa = bancoDeDados.find( it => it.id == id)
//     if (!pessoa) {
//         res.send({message: "Pessoa não encontrada"})
//     }
//     res.send ({ pessoa })
// })

// app.get("/api/pessoa", (req, res) => {
// //const id = req.query.id
// //const name = req.query.name
// const { id, name } = req.query

// if(!id || !name) {
// res.send ({ masage:"Favor informar id e name"})
// }
// bancoDeDados.push({ id, name })
// res.send({ massage: "Pessoa criada com sucesso"})

// // const pessoa = {
// //     nome:"joao",
// //     idade: 18, 
// //     cpf: 12312312312,
// //     altura: 170,
// //     peso: 70,
// // }
// })

// app.get("/api/alterar/:id", (req, res) => {
// const { id, name } = req.params
// if(!id || !name) {
// res.send ({ masage:"Favor informar id e name"})
// }
// bancoDeDados.push({ id, name })
// res.send({ massage: "Pessoa alterada com sucesso"})

// })
// //query= nao obrigatorio
// //params=obrigatorio-> quando voce ta procurando algo esquecido
//post é ultilizado para cadastrar 
// put é usado para atualizar um rescurso exixtente no servidor 

const app = express()

app.use(express.json())

app.use('api/v1/cachorro' , cachorro)
// //somar 
// app.post("/api/v1/somar", (req, res) => {

// const { num1, num2 } = req.body
// const resultado = Number(num1) + Number(num2)

// res.status(200).send({ message: resultado })

// })

// //subtrair
// app.post("/api/v1/subtrair", (req, res) => {

// const { num1, num2 } = req.body
// const resultado = Number(num1) - Number(num2)

// res.status(200).send({ message: resultado })

// })
// //multiplicar
// app.get("/api/v1/multiplicar", (req, res) => {

// const { num1, num2 } = req.query
// const resultado = Number(num1) /  Number(num2)

// res.status(200).send({ message: resultado })

// })
// //dividir
// app.get("/api/v1/dividir", (req, res) => {

// const { num1, num2 } = req.query
// const resultado = Number(num1) * Number(num2)

// res.status(200).send({ message: resultado })

// })


app.listen(3000, () => {
    console.log('Servidor escutando na porta 3000')
})

