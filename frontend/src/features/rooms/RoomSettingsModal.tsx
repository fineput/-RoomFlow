import { UserMinus, Loader2, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import api from '../../api/axios';
import { useState, useEffect } from 'react';

const RoomSettingsModal = ({ room, isOpen, onClose, onUpdate }: any) => {
    const [name, setName] = useState('');
    const [members, setMembers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (room) {
            setName(room.name);
        }
    }, [room, isOpen]);

    useEffect(() => {
        const fetchMembers = async () => {
            if (isOpen && room?.id) {
                setIsLoading(true);
                try {
                    const res = await api.get(`/rooms/${room.id}/collaborators`);
                    setMembers(res.data);
                } catch (error) {
                    console.error("Error loading members:", error);
                } finally {
                    setIsLoading(false);
                }
            }
        };

        fetchMembers();
    }, [isOpen, room]);

    const handleUpdateRoom = async () => {
        if (!name.trim()) return;

        setIsSaving(true);
        try {
            await api.put(`/rooms/${room.id}`, { name });
            onUpdate();
            onClose();
        } catch (error) {
            console.error("Error updating room:", error);
            alert("Failed to update room name");
        } finally {
            setIsSaving(false);
        }
    };

    const handleRemoveMember = async (userId: number) => {
        if (window.confirm('Remove this user?')) {
            try {
                await api.delete(`/rooms/${room.id}/collaborators/${userId}`);
                setMembers(members.filter((m: any) => m.userId !== userId));
            } catch (error) {
                console.error("Error removing member:", error);
                alert("Failed to remove member");
            }
        }
    };

    const handleDeleteRoom = async () => {
        if (window.confirm('Are you sure you want to delete this room? This action cannot be undone.')) {
            try {
                await api.delete(`/rooms/${room.id}`);
                onUpdate();
                onClose();
            } catch (error: any) {
                alert(error.response?.data?.message || 'Error during deletion');
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Settings: ${room?.name}`}>
            <div className="space-y-6">
                <div className="space-y-3">
                    <h3 className="font-semibold text-gray-700">General Information</h3>
                    <div className="flex flex-col gap-3">
                        <input
                            className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-indigo-500"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Room name"
                        />
                        
                        <button
                            onClick={handleUpdateRoom}
                            disabled={isSaving || !name.trim()}
                            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition disabled:bg-indigo-300 flex items-center justify-center gap-2"
                        >
                            {isSaving && <Loader2 size={18} className="animate-spin" />}
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>

                <div className="space-y-3">
                    <h3 className="font-semibold text-gray-700">Members</h3>
                    <div className="max-h-52 overflow-y-auto border rounded-lg divide-y bg-white">
                        {isLoading ? (
                            <div className="p-4 text-center text-gray-500 flex justify-center items-center gap-2">
                                <Loader2 size={16} className="animate-spin" /> Loading...
                            </div>
                        ) : members.length === 0 ? (
                            <div className="p-4 text-center text-gray-400 text-sm">No members found</div>
                        ) : (
                            members.map((m: any) => (
                                <div key={m.userId} className="p-3 flex justify-between items-center hover:bg-gray-50 transition">
                                    <div className="overflow-hidden">
                                        <p className="text-sm font-medium text-gray-900 truncate">
                                            {m.User?.email || 'Unknown User'}
                                        </p>
                                        <p className="text-xs text-indigo-600 font-semibold uppercase">{m.role}</p>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveMember(m.userId)}
                                        className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                                        title="Remove member"
                                    >
                                        <UserMinus size={18} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {room?.userRole === 'Admin' && (
                    <div className="pt-4 border-t border-red-100">
                        <button
                            onClick={handleDeleteRoom}
                            className="w-full flex items-center justify-center gap-2 text-red-600 border border-red-200 py-2 rounded-lg hover:bg-red-50 transition-colors font-medium"
                        >
                            <Trash2 size={18} />
                            Delete Room
                        </button>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default RoomSettingsModal;