'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Flight {
    id: number;
    flight_number: string;
    airline_code: string;
    airline_name: string;
    airline_logo: string | null;
    destination: string;
    destination_code: string;
    scheduled_time: string;
    estimated_time: string | null;
    actual_time: string | null;
    gate: string | null;
    terminal: string | null;
    counter: string | null;
    status: string;
    remarks: string | null;
    aircraft_type: string | null;
    baggage_belt: number | null;
}

export default function FlightBoard() {
    const [flights, setFlights] = useState<Flight[]>([]);
    const [currentTime, setCurrentTime] = useState<Date | null>(null);
    const [loading, setLoading] = useState(true);

    // Update clock setiap detik
    useEffect(() => {
        setCurrentTime(new Date()); // Set initial time on client
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Fetch flights data
    useEffect(() => {
        fetchFlights();
        const interval = setInterval(fetchFlights, 30000); // Auto-refresh tiap 30 detik
        return () => clearInterval(interval);
    }, []);

    const fetchFlights = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/flights`);
            const data = await response.json();
            setFlights(data.data || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching flights:', error);
            setLoading(false);
        }
    };

    const getStatusClass = (status: string) => {
        const statusMap: { [key: string]: string } = {
            'Scheduled': 'status-scheduled',
            'Check-in': 'status-scheduled',
            'Boarding': 'status-boarding',
            'Gate Closed': 'status-delayed',
            'Departed': 'status-departed',
            'Delayed': 'status-delayed',
            'Cancelled': 'status-cancelled',
            'Landed': 'status-landed',
        };
        return statusMap[status] || 'status-scheduled';
    };

    const formatTime = (timeString: string | null) => {
        if (!timeString) return '--:--';
        return timeString.substring(0, 5); // HH:MM
    };

    return (
        <div className="board-container">
            {/* Header - Seperti Display Bandara Asli */}
            <div className="board-header">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="font-display text-board-xl text-white mb-2">
                            DEPARTURE BOARD
                        </h1>
                        <p className="text-gray-400 text-lg">
                            Soekarno-Hatta International Airport - Terminal 3
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="digital-clock" suppressHydrationWarning>
                            {currentTime ? currentTime.toLocaleTimeString('en-US', {
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                                hour12: false
                            }) : '--:--:--'}
                        </div>
                        <p className="text-gray-400 text-sm mt-1" suppressHydrationWarning>
                            {currentTime ? currentTime.toLocaleDateString('id-ID', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            }) : '...'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Flight Table Header - Layout Bandara Asli */}
            <div className="bg-board-navy border-2 border-board-accent rounded-t-lg overflow-hidden">
                <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-board-blue font-semibold text-gray-300 uppercase tracking-wider text-sm">
                    <div className="col-span-1 text-center">Time</div>
                    <div className="col-span-2">Flight</div>
                    <div className="col-span-3">Airline</div>
                    <div className="col-span-3">Destination</div>
                    <div className="col-span-1 text-center">Gate</div>
                    <div className="col-span-2 text-center">Status</div>
                </div>
            </div>

            {/* Flight Rows */}
            <div className="space-y-0">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="spinner"></div>
                    </div>
                ) : flights.length === 0 ? (
                    <div className="bg-board-navy border border-board-blue rounded-b-lg p-10 text-center">
                        <p className="text-gray-400 text-xl">No flights scheduled</p>
                    </div>
                ) : (
                    flights.map((flight, index) => (
                        <div
                            key={flight.id}
                            className="grid grid-cols-12 gap-4 px-6 py-5 bg-board-navy border-b border-board-blue hover:bg-board-blue transition-all duration-300 items-center"
                            style={{
                                animationDelay: `${index * 0.1}s`,
                                animation: 'slideUp 0.5s ease-out forwards'
                            }}
                        >
                            {/* TIME - Scheduled & Actual */}
                            <div className="col-span-1 text-center">
                                <div className="font-mono text-2xl font-bold text-white">
                                    {formatTime(flight.scheduled_time)}
                                </div>
                                {flight.estimated_time && flight.estimated_time !== flight.scheduled_time && (
                                    <div className="font-mono text-sm text-yellow-400 mt-1">
                                        {formatTime(flight.estimated_time)}
                                    </div>
                                )}
                            </div>

                            {/* FLIGHT NUMBER */}
                            <div className="col-span-2">
                                <div className="flight-number text-2xl">
                                    {flight.airline_code}-{flight.flight_number}
                                </div>
                                {flight.aircraft_type && (
                                    <div className="text-sm text-gray-500 mt-1">
                                        {flight.aircraft_type}
                                    </div>
                                )}
                            </div>

                            {/* AIRLINE - Logo + Name */}
                            <div className="col-span-3 flex items-center gap-3">
                                <div className="airline-logo">
                                    <Image
                                        src={flight.airline_logo
                                            ? `${process.env.NEXT_PUBLIC_ASSETS_URL}${flight.airline_logo}`
                                            : `${process.env.NEXT_PUBLIC_ASSETS_URL}/airlines/default.png`
                                        }
                                        alt={flight.airline_name}
                                        width={64}
                                        height={64}
                                        className="object-contain"
                                        unoptimized
                                    />
                                </div>
                                <div>
                                    <div className="font-semibold text-lg text-white">
                                        {flight.airline_name}
                                    </div>
                                    <div className="text-sm text-gray-400">
                                        {flight.airline_code}
                                    </div>
                                </div>
                            </div>

                            {/* DESTINATION */}
                            <div className="col-span-3">
                                <div className="text-2xl font-bold text-white">
                                    {flight.destination}
                                </div>
                                <div className="text-sm text-gray-400 mt-1">
                                    {flight.destination_code}
                                </div>
                            </div>

                            {/* GATE */}
                            <div className="col-span-1 text-center">
                                <div className="gate-display">
                                    {flight.gate || '--'}
                                </div>
                                {flight.terminal && (
                                    <div className="text-xs text-gray-500 mt-1">
                                        {flight.terminal}
                                    </div>
                                )}
                            </div>

                            {/* STATUS */}
                            <div className="col-span-2 text-center">
                                <span className={`status-badge ${getStatusClass(flight.status)}`}>
                                    {flight.status}
                                </span>
                                {flight.remarks && (
                                    <div className="text-xs text-gray-400 mt-2">
                                        {flight.remarks}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer Info */}
            <div className="mt-8 text-center text-gray-500 text-sm">
                <p>Flight information is updated every 30 seconds</p>
                <p className="mt-1">Please check with your airline for the latest information</p>
            </div>
        </div>
    );
}
