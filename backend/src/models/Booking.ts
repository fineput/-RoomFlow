const {DataTypes: BookingTypes, Model: BookingModel} = require('sequelize')
const bookingDb = require('../config/db')

class Booking extends BookingModel {
    public id!: number;
    public startTime!: Date;
    public endTime!: Date;
}

Booking.init({
    id: {type: BookingTypes.INTEGER, autoIncrement: true, primaryKey: true},
    startTime: {type: BookingTypes.DATE, allowNull: false},
    endTime: {type: BookingTypes.DATE, allowNull: false},
    roomId: { type: BookingTypes.INTEGER, allowNull: false },
    userId: { type: BookingTypes.INTEGER, allowNull: false },
}, {sequelize: bookingDb, tableName: 'bookings'});

module.exports = Booking;

export {};