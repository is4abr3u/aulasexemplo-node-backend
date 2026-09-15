import database from "../config/database.js"

class Usuario {
    constructor() {
        this.model = database.db.define("Usuarios", {
            id: {
                type: database.db.Sequelize.INTEGER,
                primaryKey: true,//CONFIGURA COMO CHAVE PRIMARIA DA TABELA
                autoIncrement: true //AUTOMATIZAÇÃO
            },
            email: {
                type: database.db.Sequelize.STRING,
                unique: true
            },
            senha: {
                type: database.db.Sequelize.STRING,
            }
        })
    }
}

export default new Usuario().model