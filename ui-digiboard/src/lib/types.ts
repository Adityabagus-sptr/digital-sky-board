export interface Flight {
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
