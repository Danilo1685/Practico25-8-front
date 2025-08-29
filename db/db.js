const { Sequelize } = require('sequelize')


const sequelize = new Sequelize('base_de_datos_nodejs', 'root', 'root1234', {
    host: 'localhost',
    dialect: 'mysql'
})

module.exports = sequelize