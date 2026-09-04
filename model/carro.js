import database from "../config/database.js"

class Carro {
    constructor() {
        this.model = database.db.define("carros", {
            id: {
                type: database.db.Sequelize.INTEGER,
                primaryKey: true,//CONFIGURA COMO CHAVE PRIMARIA DA TABELA
                autoIncrement: true //AUTOMATIZAÇÃO
            },
            marca: {
                type: database.db.Sequelize.STRING,
            },
            ano: {
                type: database.db.Sequelize.INTEGER,
            }
        })
    }
}

export default new Carro().model