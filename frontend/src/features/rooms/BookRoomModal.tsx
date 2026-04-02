import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import api from '../../api/axios';
import { Calendar, Clock } from 'lucide-react';

interface BookRoomModalProps {
    isOpen: boolean;
    onClose: () => void;
    room: { id: number; name: string } | null;
}

const BookRoomModal: React.FC<BookRoomModalProps> = ({ isOpen, onClose, room }) => {
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [loading, setLoading] = useState(false);

    if (!room) return null;

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const start = new Date(`${date}T${startTime}:00`);
        const end = new Date(`${date}T${endTime}:00`);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            alert("Please select a valid date and time");
            setLoading(false);
            return;
        }

        try {
            await api.post('/bookings', {
                roomId: room.id,
                startTime: start.toISOString(),
                endTime: end.toISOString()
            });
            alert(`Room ${room.name} booked successfully!`);
            onClose();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Booking failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Book ${room.name}`}>
            <form onSubmit={handleBooking} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <Calendar size={16} /> Date
                    </label>
                    <input
                        type="date"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                            <Clock size={16} /> From
                        </label>
                        <input
                            type="time"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                            <Clock size={16} /> To
                        </label>
                        <input
                            type="time"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
                >
                    {loading ? 'Processing...' : 'Confirm Booking'}
                </button>
            </form>
        </Modal>
    );
};

export default BookRoomModal;