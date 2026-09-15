import ServiceUsuario from '../service/Usuario.js'

class ControllerUsuario {

    // recebebimento e saida das info 
    async Buscar(_, res) {
        try {
            const usuarios = ServiceUsuario.Buscar()
            res.send({ mensagem: usuarios })

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }

    }

    async Detalhe(req, res) {
        try {

            const id = req.params.id
            // para cada id, que é um Usuario = ao id que vc pesquisou ele retorna e salva, neste id
            const Usuario = ServiceUsuario.Detalhe(id)

            res.status(200).send({ mensagem: Usuario })

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }

    }
    // funçao(parametros, parametros, parametros)
    async Criar(req, res) {
        try {
            const { id, email, senha } = req.body

            await ServiceUsuario.Criar(id, email, senha)

            res.status(201).send({ mensagem: "Cadastrado com sucesso" })
        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }

    }

    async Alterar(req, res) {

        try {
            const { email, senha } = req.body
            const id = req.params.id

            await ServiceUsuario.Alterar(id, email, senha)

            res.status(201).send({ mensagem: "Cadastrado com sucesso" })
        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }

    async Deletar(req, res) {

        try {
            const id = req.body.id

            await ServiceUsuario.Deletar(id)

            res.status(204).send({ menssagem: "deletado" })
        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }
    }

    async Login(req, res) {
        try {
            const { email, senha } = req.body
            const token = await ServiceUsuario.Login(email, senha)

            res.status(200).send({
                token
            })

        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })

        }

    }


}

export default new ControllerUsuario()