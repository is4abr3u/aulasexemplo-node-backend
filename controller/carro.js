import ServiceCarro from '../service/carro.js'

class ControllerCarro {

    // recebebimento e saida das info 
    Buscar(_, res) {
        try {
            const carros = ServiceCarro.Buscar()
            res.send({ mensagem: carros })

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }

    }

    Detalhe(req, res) {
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
    Criar(req, res) {
        try {

            const { id, marca, ano } = req.body

            res.status(201).send({ menssagem: "Cadastro feito" })

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }

    }

    Alterar(req, res) {

        try {

        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }
    }

    Deletar(req, res) {

        try {
            const id = req.body.id

            ServiceCarro.Deletar(id)

            res.status(204).send({ menssagem: "deletado" })
        } catch (error) {

            res.status(500).send({
                mensagem: error.menssagem
            })
        }
    }
}

export default new ControllerCarro()