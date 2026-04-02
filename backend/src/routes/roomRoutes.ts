const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
import authenticateToken from '../middleware/auth';

router.use(authenticateToken as any);

router.get('/', roomController.getAllRooms);
router.post('/', roomController.createRoom);
router.put('/:roomId', roomController.updateRoom);
router.get('/:roomId/collaborators', roomController.getRoomCollaborators);
router.post('/:id/invite', roomController.inviteUser);
router.delete('/:roomId', roomController.deleteRoom);
router.delete('/:roomId/collaborators/:userId', roomController.removeCollaborator);

module.exports = router;

export {};