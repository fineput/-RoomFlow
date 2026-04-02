const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const sequelize = require ('./config/db')
const roomRoutes = require('./routes/roomRoutes')
const bookingRoutes = require('./routes/bookingRoutes')
const userRoutes = require('./routes/userRoutes')

const User = require('./models/User')
const Room = require('./models/Room')
const Booking = require('./models/Booking')
const RoomCollaborator = require('./models/RoomCollaborator');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Звязки
User.hasMany(Booking, {foreignKey: 'userId'});
Booking.belongsTo(User, {foreignKey: 'userId'});
Room.hasMany(Booking, {foreignKey: 'roomId'});
Booking.belongsTo(Room, {foreignKey: 'roomId'});

User.belongsToMany(Room, {through: RoomCollaborator, foreignKey: 'userId'});
Room.belongsToMany(User, { through: RoomCollaborator, foreignKey: 'roomId' });

Room.hasMany(RoomCollaborator, { foreignKey: 'roomId' });
RoomCollaborator.belongsTo(Room, { foreignKey: 'roomId' });

User.hasMany(RoomCollaborator, { foreignKey: 'userId' });
RoomCollaborator.belongsTo(User, { foreignKey: 'userId' });

app.use('/api/rooms', roomRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;


sequelize.sync({alter: true})
    .then(() => {
        console.log('✅ Database connected and synced');
        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
    })
    .catch((err: any) => console.error('❌ DB Connection Error:', err))


export {};