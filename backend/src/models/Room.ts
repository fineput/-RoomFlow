const {DataTypes: RoomTypes, Model: RoomModel} = require('sequelize')
const roomDb = require('../config/db')

class Room extends RoomModel {
    public id!: number;
    public name!: string;
    public capacity!: number;
}

Room.init({
    id: {type: RoomTypes.INTEGER, autoIncrement: true, primaryKey: true},
    name: {type: RoomTypes.STRING, allowNull: false},
    capacity: {type: RoomTypes.INTEGER, allowNull: false, defaultValue: 10},
}, {sequelize: roomDb, tableName: 'rooms'});

module.exports = Room;

export {};