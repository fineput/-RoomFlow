import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
const Room = require ('../models/Room');
const RoomCollaborator = require ('../models/RoomCollaborator');
const {Op} = require('sequelize')
const Booking = require('../models/Booking');

exports.createBooking = async (req: AuthRequest, res: Response) => {
    try {
        const {roomId, startTime, endTime} = req.body;
        const currentUserId = req.user?.userId;
        if (!currentUserId) {
            return res.status(401).json({ message: 'User not authenticated' });
        }

        const conflict = await Booking.findOne({
            where: {
                roomId,
                [Op.or]: [
                    {startTime: {[Op.between]: [startTime, endTime]}},
                    {endTime: {[Op.between]: [startTime, endTime]}},
                    {
                        [Op.and]: [
                            {startTime: {[Op.lte]: startTime}},
                            {endTime: {[Op.gte]: endTime}}
                        ]
                    }
                ]
            }
        });

        if (conflict) {
            return res.status(400).json({message: 'This time is already taken!'})
        }

        const newBooking = await Booking.create({roomId, userId: currentUserId, startTime, endTime})
        res.status(201).json(newBooking)
    } catch (error: any) {
        res.status(500).json({message: error.message})
    }
}

exports.deleteBooking = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.user?.userId;

        const deleted = await Booking.destroy({ 
            where: { id, userId } 
        });

        if (!deleted) return res.status(404).json({ message: "Бронювання не знайдено" });

        res.json({ message: "Бронювання скасовано" });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};


exports.getUserBookings = async (req: AuthRequest, res: Response) => {
    try {
        const currentUserId = req.user?.userId;

        if (!currentUserId) {
            return res.status(401).json({ message: 'User not authenticated' });
        }

        const bookings = await Booking.findAll({
            include: [{
                model: Room,
                required: true,
                include: [{
                    model: RoomCollaborator,
                    where: { userId: currentUserId },
                    required: true
                }]
            }],
            order: [['startTime', 'ASC']]
        });

        res.json(bookings);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};