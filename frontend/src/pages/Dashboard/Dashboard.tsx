import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Users, Plus, Settings } from 'lucide-react';
import CreateRoomModal from '../../features/rooms/CreateRoomModal';
import BookRoomModal from '../../features/rooms/BookRoomModal';
import AddMemberModal from '../../features/rooms/AddMemberModal';
import RoomSettingsModal from '../../features/rooms/RoomSettingsModal';

interface Room {
    id: number;
    name: string;
    capacity: number;
    userRole: 'Admin' | 'User';
}

const Dashboard = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);

    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

    const handleOpenSettings = (room: Room) => {
        setSelectedRoom(room);
        setIsSettingsModalOpen(true);
    };

    const handleOpenBooking = (room: Room) => {
        setSelectedRoom(room);
        setIsBookingModalOpen(true);
    };

    const fetchRooms = async () => {
        setLoading(true)
        try {
            const response = await api.get('/rooms');
            setRooms(response.data);
        } catch (error) {
            console.error("Failed to fetch rooms", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, [])


    return (
        <main className="flex-1 ml-64 p-8 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Available Rooms</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
                    <Plus size={20} /> Create Room
                </button>
            </div>

            {loading ? (
                <p>Loading rooms...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rooms.map(room => (
                        <div key={room.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-bold text-lg text-gray-900">{room.name}</h3>
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${room.userRole === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                    {room.userRole}
                                </span>

                                {room.userRole === 'Admin' && (
                                    <button
                                        onClick={() => handleOpenSettings(room)}
                                        className="p-1 text-gray-400 hover:text-indigo-600 transition"
                                    >
                                        <Settings size={18} />
                                    </button>
                                )}
                            </div>
                            <p className="text-gray-500 mb-6 flex items-center gap-2">
                                <Users size={16} /> Capacity: {room.capacity} persons
                            </p>
                            <button
                                onClick={() => {
                                    setSelectedRoom(room);
                                    setIsAddMemberModalOpen(true);
                                }}
                                className="mt-2 text-sm text-gray-500 hover:text-indigo-600 flex items-center gap-1 mx-auto"
                            >
                                <Plus size={14} /> Add Member
                            </button>
                            <button
                                onClick={() => handleOpenBooking(room)}
                                className="w-full py-2 bg-gray-50 text-indigo-600 font-semibold rounded-lg border border-indigo-100 hover:bg-indigo-600 hover:text-white transition">
                                Book Now
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <CreateRoomModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onRoomCreated={fetchRooms}
            />

            <BookRoomModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                room={selectedRoom}
            />

            <AddMemberModal
                isOpen={isAddMemberModalOpen}
                onClose={() => setIsAddMemberModalOpen(false)}
                roomId={selectedRoom?.id || 0}
            />

            <RoomSettingsModal 
                isOpen={isSettingsModalOpen} 
                onClose={() => setIsSettingsModalOpen(false)} 
                room={selectedRoom} 
                onUpdate={fetchRooms} // Передаємо функцію оновлення списку
            />

        </main>
    );
};

export default Dashboard;