import {Request, Response} from 'express'
import { AuthRequest } from '../middleware/auth';
const Room = require('../models/Room');
const User = require('../models/User')
const RoomCollaborator = require('../models/RoomCollaborator')

exports.inviteUser = async (req: any, res: any) => {
    try {
        const {id} = req.params;
        const {email, role} = req.body;

        const userToInvite = await User.findOne({where: {email}});
        if(!userToInvite) {
            return res.status(404).json({message: 'User not found!'})
        }

        const existing = await RoomCollaborator.findOne({
            where: {userId: userToInvite.id, roomId: id}
        })

        if(existing) {
            return res.status(400).json({message: 'User already have access!'})
        }

        const collaborator = await RoomCollaborator.create({
            userId: userToInvite.id,
            roomId: id,
            role: role || 'User'
        })

        res.status(201).json({message: 'User added successfully!'})
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

exports.getAllRooms = async (req: AuthRequest, res: Response) => {
    try {
        const collaborators = await RoomCollaborator.findAll({
            where: { userId: req.user?.userId || 0},
            include: [{ model: Room }]
        });
        
        const rooms = collaborators.map((c: any) => {
            const roomData = c.Room.toJSON();
            return {
                ...roomData,
                userRole: c.role
            };
        });

        res.json(rooms);
    } catch (error: any) {
        res.status(500).json({message: error.message})
    }
}

exports.createRoom = async (req: AuthRequest, res: Response) => {
    try{
        const {name, capacity} = req.body;
        const newRoom = await Room.create({name, capacity})
        await RoomCollaborator.create({
            userId: req.user?.userId,
            roomId: newRoom.id,
            role: 'Admin'
        });
        res.status(201).json(newRoom)
    } catch (error: any) {
        res.status(400).json({message: error.message})
    }
}

exports.deleteRoom = async (req: AuthRequest, res: Response) => {
    try {
        const { roomId } = req.params;
        const userId = req.user?.userId;

        const collaborator = await RoomCollaborator.findOne({
            where: { roomId, userId, role: 'Admin' }
        });

        if (!collaborator) {
            return res.status(403).json({ 
                message: 'Only admin can delete!' 
            });
        }

        await RoomCollaborator.destroy({ where: { roomId } });
        await Room.destroy({ where: { id: roomId } });
        res.json({ message: 'Delete room!' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateRoom = async (req: AuthRequest, res: Response) => {
    const { roomId } = req.params;
    const { name, capacity } = req.body;
    await Room.update({ name, capacity }, { where: { id: roomId } });
    res.json({ message: 'update' });
};


exports.removeCollaborator = async (req: AuthRequest, res: Response) => {
    const { roomId, userId } = req.params;
    await RoomCollaborator.destroy({ where: { roomId, userId } });
    res.json({ message: 'User delete!' });
};

exports.getRoomCollaborators = async (req: Request, res: Response) => {
    try {
        const { roomId } = req.params;
        const collaborators = await RoomCollaborator.findAll({
            where: { roomId },
            include: [{ 
                model: User, 
                attributes: ['email']
            }]
        });
        res.json(collaborators);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export {}