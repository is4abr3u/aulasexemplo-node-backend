import ServiceCarro from '../service/carro.js'

class ControllerCarro {

    // recebebimento e saida das info 
    async Buscar(_, res) {
        try {
            const carros = ServiceCarro.Buscar()
            res.send({ mensagem: carros })

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }

    }

    async Detalhe(req, res) {
        try {

            const id = req.params.id
            // para cada id, que é um carro = ao id que vc pesquisou ele retorna e salva, neste id
            const carro = ServiceCarro.Detalhe(id)

            res.status(200).send({ mensagem: carro })

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }

    }
    // funçao(parametros, parametros, parametros)
    async Criar(req, res) {
        try {
            const { id, marca, ano } = req.body

            await ServiceCarro.Criar(id, marca, ano)
            
            res.status(201).send({ mensagem: "Cadastrado com sucesso" })
        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }

    }

    async Alterar(req, res) {

        try {
            const { marca, ano } = req.body
            const id = req.params.id

           await ServiceCarro.Alterar(id, marca, ano)
            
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

           await ServiceCarro.Deletar(id)

            res.status(204).send({ menssagem: "deletado" })
        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }
    }
}

export default new ControllerCarro()