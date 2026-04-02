import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Calendar, Clock, MapPin, Trash2, Loader2 } from 'lucide-react';

interface Booking {
    id: number;
    startTime: string;
    endTime: string;
    Room: {
        name: string;
    };
}

const MyBookings = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const fetchBookings = async () => {
        try {
            const response = await api.get('/bookings');
            setBookings(response.data);
        } catch (error) {
            console.error("Error fetching bookings", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);


    const handleDelete = async (id: number) => {
        if (!window.confirm('Ви впевнені, що хочете скасувати це бронювання?')) return;

        setDeletingId(id);
        try {
            await api.delete(`/bookings/${id}`);
            setBookings(prev => prev.filter(booking => booking.id !== id));
        } catch (error) {
            console.error("Error deleting booking", error);
            alert("Не вдалося скасувати бронювання");
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleDateString('uk-UA');
    };

    const formatTime = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) return <div className="p-8 text-gray-500">Завантаження бронювань...</div>;

    return (
        <div className="p-8 max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Мої Бронювання</h2>

            {bookings.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl border-2 border-dashed border-gray-200 text-center text-gray-500">
                    У вас ще немає активних бронювань.
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-6">
                                <div className="bg-indigo-100 p-4 rounded-xl text-indigo-600">
                                    <Calendar size={28} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        <MapPin size={18} className="text-indigo-500" />
                                        {booking.Room?.name || 'Зала'}
                                    </h3>
                                    <div className="flex gap-4 mt-2 text-sm text-gray-600">
                                        <span className="flex items-center gap-1 font-medium">
                                            {formatDate(booking.startTime)}
                                        </span>
                                        <span className="flex items-center gap-1 text-gray-400">|</span>
                                        <span className="flex items-center gap-1 font-medium text-indigo-600">
                                            <Clock size={14} />
                                            {formatTime(booking.startTime)} — {formatTime(booking.endTime)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={() => handleDelete(booking.id)}
                                disabled={deletingId === booking.id}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {deletingId === booking.id ? (
                                    <Loader2 size={20} className="animate-spin text-red-500" />
                                ) : (
                                    <Trash2 size={20} />
                                )}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;