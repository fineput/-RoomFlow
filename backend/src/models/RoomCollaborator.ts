const { DataTypes, Model } = require('sequelize');
const db = require('../config/db');

class RoomCollaborator extends Model {
    public id!: number;
    public userId!: number;
    public roomId!: number;
    public role!: 'Admin' | 'User';
}

RoomCollaborator.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, },
    roomId: { type: DataTypes.INTEGER, allowNull: false, },
    role: { type: DataTypes.STRING, allowNull: false, defaultValue: 'User', },
}, { sequelize: db, modelName: 'RoomCollaborator', tableName: 'RoomCollaborators'})

module.exports = RoomCollaborator;
export { };