'use client';
import { useState } from 'react';
import StatusBadge from './StatusBadge';
import Modal from './Modal';
import { Edit, Trash2, Plus } from 'lucide-react';
import { Flight } from '@/lib/types';

interface FlightTableProps {
    flights: Flight[];
    onEdit: (flight: Flight) => void;
    onDelete: (id: number) => void;
    onCreate: () => void;
    loading: boolean;
}

export default function FlightTable({
    flights,
    onEdit,
    onDelete,
    onCreate,
    loading
}: FlightTableProps) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);

    const handleDeleteClick = (id: number) => {
        setDeleteId(id);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (deleteId) {
            onDelete(deleteId);
        }
        setShowDeleteModal(false);
        setDeleteId(null);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <>
            <div className="bg-board-navy rounded-lg shadow-board overflow-hidden border border-board-blue">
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
                        {flights.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="text-center py-10 text-gray-400">
                                    No flights found. Click "Add Flight" to create one.
                                </td>
                            </tr>
                        ) : (
                            flights.map((flight) => (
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
                                                onClick={() => onEdit(flight)}
                                                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(flight.id)}
                                                className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Confirm Delete"
            >
                <div className="space-y-4">
                    <p className="text-gray-300">
                        Are you sure you want to delete this flight? This action cannot be undone.
                    </p>
                    <div className="flex gap-3">
                        <button onClick={confirmDelete} className="btn-danger flex-1">
                            Delete
                        </button>
                        <button
                            onClick={() => setShowDeleteModal(false)}
                            className="btn-secondary flex-1"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
