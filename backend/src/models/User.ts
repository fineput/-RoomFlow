const {DataTypes, Model} = require ('sequelize')
const db = require('../config/db')

class User extends Model {
    public id!: number;
    public email!: string;
    public password!: string;
    public name!: string;
}

User.init({
    id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    email: {type: DataTypes.STRING, unique: true, allowNull: false},
    password: {type: DataTypes.STRING, allowNull: false},
    name: {type: DataTypes.STRING, allowNull: false},
}, {sequelize: db, tableName: 'users'});

module.exports = User;
export {}