import Modal from '../../components/ui/Modal'
import api from '../../api/axios'
import type React from 'react';
import { useState } from 'react';


interface CreateRoomModalProps {
    isOpen: boolean;
    onClose: () => void;
    onRoomCreated: () => void
}

const CreateRoomModal: React.FC<CreateRoomModalProps> = ({ isOpen, onClose, onRoomCreated }) => {
    const [name, setName] = useState('');
    const [capacity, setCapacity] = useState<number>(1);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/rooms', { name, capacity });
            onRoomCreated();
            onClose();
            setName('');
            setCapacity(1)
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to create room');
        } finally { setLoading(false) }
    }
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Room">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Room Name</label>
                    <input
                        type="text"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="e.g. Conference Room A"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Capacity (persons)</label>
                    <input
                        type="number"
                        min="1"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        value={capacity}
                        onChange={(e) => setCapacity(Number(e.target.value))}
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition ${loading ? 'opacity-50' : ''}`}
                >
                    {loading ? 'Creating...' : 'Create Room'}
                </button>
            </form>
        </Modal>
    )
}

export default CreateRoomModal