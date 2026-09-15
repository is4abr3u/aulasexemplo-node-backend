import RepositoryUsuario from '../repository/usuario.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const segredo = "is4Abr3u"

class ServiceUsuario {

    // Core- Regra de Negocio
    async Buscar() {
        return RepositoryUsuario.Find()
    }

    Detalhe(id) {
        // if(!id) {
        //     throw new Error("Favor informar o ID")
        // }

        // const Usuario = RepositoryUsuario.find(it => it.id === id)

        // if(!Usuario) {
        //     throw new Error(`ID ${id} do Usuario não encontrado`)
        // }

        // return Usuario
    }
    // Função(parametros, parametros, parametros)
    async Criar(email, senha) {
        if (!email || !senha) {
            throw new Error("Favor informar todos os dados")
        }
        // retorna o Usuario que foi criado
        const usuario = await RepositoryUsuario.Create(email, senha)


        return usuario
    }

    async Alterar(id, email, senha) {

        if (!id || !email || !senha) {
            throw new Error("Favor informar os dados");
        }


        const usuarioAlterado = await RepositoryUsuario.Update(id, email, senha)

        return usuarioAlterado
    }

    async Deletar(id) {
        if (!id) {
            throw new Error("Favor informar o ID")
        }

        const usuario = await RepositoryUsuario.Delete(id)

        return id
    }

    async Login(email, senha) {
        if (!email || !senha) {
            throw new Error("Email e senha inválido")
        }

        const usuario = await RepositoryUsuario.FindByEmail(email)

        if (!usuario) {
            throw new Error("Email e senha inválido")
        }

        if (
            !(await bcrypt.compare(String(senha), usuario.senha))
        ){
            throw new Error("Email e senha inválido")
        }

        return jwt.sign(
            {id: usuario.id, email}, //dados sensiveis nao vai no jwt
            segredo, 
            {expiresIn: 60 * 60} //esse treco é um valor numerico que diz quando o token vai expirar
        )
    }
}

export default new ServiceUsuario()