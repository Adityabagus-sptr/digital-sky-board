'use client';
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { logout, getUser } from '@/lib/auth';
import api from '@/lib/api';
import StatusBadge from '@/components/StatusBadge';
import { LogOut, Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { Flight } from '@/lib/types';

// Predefined options for dropdowns
const AIRLINES = [
    { code: 'GA', name: 'Garuda Indonesia', logo: '/airlines/garuda.png' },
    { code: 'JT', name: 'Lion Air', logo: '/airlines/lion.png' },
    { code: 'QZ', name: 'AirAsia', logo: '/airlines/airasia.png' },
    { code: 'QG', name: 'Citilink', logo: '/airlines/citilink.png' },
];

const DESTINATIONS = [
    { name: 'Singapore', code: 'SIN' },
    { name: 'Denpasar', code: 'DPS' },
    { name: 'Bangkok', code: 'BKK' },
    { name: 'Surabaya', code: 'SUB' },
    { name: 'Tokyo', code: 'NRT' },
    { name: 'Medan', code: 'KNO' },
    { name: 'Kuala Lumpur', code: 'KUL' },
    { name: 'Yogyakarta', code: 'JOG' },
    { name: 'Hong Kong', code: 'HKG' },
    { name: 'Makassar', code: 'UPG' },
    { name: 'Phuket', code: 'HKT' },
    { name: 'Batam', code: 'BTH' },
];

const GATES = ['A1', 'A2', 'A3', 'A8', 'A12', 'A15', 'B05', 'B12', 'B18', 'C3', 'C5', 'C7', 'D2', 'D8', 'D11'];
const TERMINALS = ['T1', 'T2', 'T3'];

export default function AdminDashboard() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null); // Ideally User interface
    const [flights, setFlights] = useState<Flight[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingFlight, setEditingFlight] = useState<Flight | null>(null);
    const [formData, setFormData] = useState<Partial<Flight>>({});

    useEffect(() => {
        const currentUser = getUser();
        setUser(currentUser);
        fetchFlights();
    }, []);

    const fetchFlights = async () => {
        try {
            setLoading(true);
            const response = await api.get('/flights');
            setFlights(response.data.data || []);
        } catch (error) {
            console.error('Error fetching flights:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logout();
    };

    const openCreateModal = () => {
        setEditingFlight(null);
        setFormData({
            flight_number: '',
            airline_code: '',
            airline_name: '',
            airline_logo: '',
            destination: '',
            destination_code: '',
            scheduled_time: '',
            gate: '',
            terminal: 'T3',
            status: 'Scheduled',
        });
        setShowModal(true);
    };

    const openEditModal = (flight: Flight) => {
        setEditingFlight(flight);
        setFormData({ ...flight });
        setShowModal(true);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            if (editingFlight) {
                await api.put(`/flights/${editingFlight.id}`, formData);
            } else {
                await api.post('/flights', formData);
            }
            setShowModal(false);
            fetchFlights();
        } catch (error: any) {
            console.error('Error saving flight:', error);
            alert('Error saving flight: ' + (error.response?.data?.message || error.message));
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this flight?')) return;

        try {
            await api.delete(`/flights/${id}`);
            fetchFlights();
        } catch (error) {
            console.error('Error deleting flight:', error);
            alert('Error deleting flight');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-board-dark via-board-navy to-board-dark p-8">
            {/* Header */}
            <div className="bg-board-navy rounded-lg shadow-board p-6 mb-8 border border-board-blue">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="font-display text-3xl font-bold text-white mb-1">
                            Admin Dashboard
                        </h1>
                        <p className="text-gray-400">
                            Welcome back, {user?.name || 'Admin'}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <a href="/" className="btn-secondary" target="_blank">
                            View Display Board
                        </a>
                        <button onClick={handleLogout} className="btn-danger flex items-center gap-2">
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Flight Management</h2>
                <div className="flex gap-3">
                    <button onClick={fetchFlights} className="btn-secondary flex items-center gap-2">
                        <RefreshCw size={18} />
                        Refresh
                    </button>
                    <button onClick={openCreateModal} className="btn-success flex items-center gap-2">
                        <Plus size={18} />
                        Add Flight
                    </button>
                </div>
            </div>

            {/* Flights Table */}
            <div className="bg-board-navy rounded-lg shadow-board overflow-hidden border border-board-blue">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Flight</th>
                                <th>Airline</th>
                                <th>Destination</th>
                                <th>Time</th>
                                <th>Gate</th>
                                <th>Status</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flights.map((flight) => (
                                <tr key={flight.id}>
                                    <td>
                                        <div className="font-mono font-bold">
                                            {flight.airline_code}-{flight.flight_number}
                                        </div>
                                        <div className="text-xs text-gray-500">{flight.aircraft_type}</div>
                                    </td>
                                    <td>{flight.airline_name}</td>
                                    <td>
                                        <div className="font-semibold">{flight.destination}</div>
                                        <div className="text-sm text-gray-500">{flight.destination_code}</div>
                                    </td>
                                    <td>
                                        <div className="font-mono">{flight.scheduled_time?.substring(0, 5)}</div>
                                        {flight.estimated_time && (
                                            <div className="text-xs text-yellow-500">
                                                Est: {flight.estimated_time.substring(0, 5)}
                                            </div>
                                        )}
                                    </td>
                                    <td>
                                        <div className="font-bold text-lg">{flight.gate || '--'}</div>
                                        <div className="text-xs text-gray-500">{flight.terminal}</div>
                                    </td>
                                    <td>
                                        <StatusBadge status={flight.status} />
                                    </td>
                                    <td>
                                        <div className="flex gap-2 justify-center">
                                            <button
                                                onClick={() => openEditModal(flight)}
                                                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(flight.id)}
                                                className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="p-6 border-b border-board-blue">
                            <h3 className="text-2xl font-bold text-white">
                                {editingFlight ? 'Edit Flight' : 'Add New Flight'}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Airline
                                    </label>
                                    <select
                                        className="input-field"
                                        value={formData.airline_code || ''}
                                        onChange={(e) => {
                                            const airline = AIRLINES.find(a => a.code === e.target.value);
                                            if (airline) {
                                                setFormData({
                                                    ...formData,
                                                    airline_code: airline.code,
                                                    airline_name: airline.name,
                                                    airline_logo: airline.logo,
                                                });
                                            }
                                        }}
                                        required
                                    >
                                        <option value="">-- Select Airline --</option>
                                        {AIRLINES.map(airline => (
                                            <option key={airline.code} value={airline.code}>
                                                {airline.name} ({airline.code})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Flight Number
                                    </label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="e.g., 210"
                                        value={formData.flight_number || ''}
                                        onChange={(e) => setFormData({ ...formData, flight_number: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Destination
                                </label>
                                <select
                                    className="input-field"
                                    value={formData.destination || ''}
                                    onChange={(e) => {
                                        const dest = DESTINATIONS.find(d => d.name === e.target.value);
                                        if (dest) {
                                            setFormData({
                                                ...formData,
                                                destination: dest.name,
                                                destination_code: dest.code,
                                            });
                                        }
                                    }}
                                    required
                                >
                                    <option value="">-- Select Destination --</option>
                                    {DESTINATIONS.map(dest => (
                                        <option key={dest.code} value={dest.name}>
                                            {dest.name} ({dest.code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Scheduled Time (HH:MM)
                                    </label>
                                    <input
                                        type="time"
                                        className="input-field"
                                        value={formData.scheduled_time || ''}
                                        onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Gate
                                    </label>
                                    <select
                                        className="input-field"
                                        value={formData.gate || ''}
                                        onChange={(e) => setFormData({ ...formData, gate: e.target.value })}
                                    >
                                        <option value="">-- Select Gate --</option>
                                        {GATES.map(gate => (
                                            <option key={gate} value={gate}>{gate}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Terminal
                                    </label>
                                    <select
                                        className="input-field"
                                        value={formData.terminal || 'T3'}
                                        onChange={(e) => setFormData({ ...formData, terminal: e.target.value })}
                                    >
                                        {TERMINALS.map(terminal => (
                                            <option key={terminal} value={terminal}>{terminal}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Status
                                    </label>
                                    <select
                                        className="input-field"
                                        value={formData.status || 'Scheduled'}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        required
                                    >
                                        <option value="Scheduled">Scheduled</option>
                                        <option value="Check-in">Check-in</option>
                                        <option value="Boarding">Boarding</option>
                                        <option value="Gate Closed">Gate Closed</option>
                                        <option value="Departed">Departed</option>
                                        <option value="Delayed">Delayed</option>
                                        <option value="Cancelled">Cancelled</option>
                                        <option value="Landed">Landed</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="submit" className="btn-primary flex-1">
                                    {editingFlight ? 'Update Flight' : 'Create Flight'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="btn-secondary flex-1"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
