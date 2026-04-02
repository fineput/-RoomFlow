import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import api from '../../api/axios';
import { Mail, ShieldCheck } from 'lucide-react';

const AddMemberModal = ({ isOpen, onClose, roomId }: { isOpen: boolean, onClose: () => void, roomId: number }) => {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<'Admin' | 'User'>('User');
    const [loading, setLoading] = useState(false);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post(`/rooms/${roomId}/invite`, { email, role });
            alert('Користувача додано!');
            onClose();
            setEmail('');
        } catch (error: any) {
            alert(error.response?.data?.message || 'Помилка при додаванні');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Додати учасника">
            <form onSubmit={handleAdd} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
                        <Mail size={16} /> Email користувача
                    </label>
                    <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="example@mail.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
                        <ShieldCheck size={16} /> Роль
                    </label>
                    <select 
                        value={role} 
                        onChange={(e) => setRole(e.target.value as 'Admin' | 'User')}
                        className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="User">User (Тільки бронювання)</option>
                        <option value="Admin">Admin (Керування кімнатою)</option>
                    </select>
                </div>
                <button 
                    disabled={loading}
                    className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700"
                >
                    {loading ? 'Додавання...' : 'Додати в команду'}
                </button>
            </form>
        </Modal>
    );
};

export default AddMemberModal;