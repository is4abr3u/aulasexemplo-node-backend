import usuarios from '../model/usuario.js'

// INSERT INTO carros (email, senha) VALUES ("FIAT", 1998)
class RepositoryUsuario {
    
    async Find() {
            const usuariosDetalhes = await usuarios.findByPk(id)

        return usuariosDetalhes
    }

    async Create(id) {
    const usuarioDetalhes = await usuarios.findByPk(id)

        return usuarioDetalhes
    }

    async Update(id, email, senha) {
        const usuarioAlterar = await usuarios.findByPk(id)

        if(!usuarioAlterar){
            throw new Error ("Usuario não encontrado")
        }

        usuarioAlterar.email = email || usuarioAlterar.email
        usuarioAlterar.senha = senha || usuarioAlterar.senha

        await usuarioAlterar.save()
    }

    async Delete(id) {

        const usuariosDeletar = await usuarios.findByPk(id)
        if(!usuariosDeletar){
            throw new Error ("Usuario não encontrado")
        }

        await usuariosDeletar.destroy()

        return usuariosDeletar
    }

    async FindByEmail(email){
        return usuarios.findOne({ where: {email}})
    }
}

export default new RepositoryUsuario()