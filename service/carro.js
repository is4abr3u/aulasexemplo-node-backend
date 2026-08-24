import RepositoryCarros from '../repository/carro.js'

class ServiceCarro {

    //throw

    // core -> regra de negócio
    Buscar() { 
        return RepositoryCarros
    }

    Detalhe(id) { 

        if (!id) {
            throw new Error("Favor informar o id")
  }
      
        const carro = RepositoryCarros.find(it => id === id)
        
        if (!carro) {
            throw new Error(`ID ${id} fo carro não encontrado`)
        }
        return carro 
          
    }

    Criar() {
        if (!id || !marca || !ano) {
            throw new Error ("Favor informar todos os dados")
                // res.send({ menssagem: " Informe todos os dados" })
                // return
            }

            RepositoryCarros.push({ id, marca, ano })
            return { id, marca, ano }

    }

    Alterar() { }

    Deletar(id) { 
         if (!id) {
            throw new Error("Favor informar o id")
  }
          RepositoryCarros.splice(it => id === id, 1)

          return id

    }

}

export default new ServiceCarro()