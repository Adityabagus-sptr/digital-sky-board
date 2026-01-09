<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class FlightRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'flight_number' => 'required|string|max:10',
            'airline_code' => 'required|string|max:3',
            'airline_name' => 'required|string|max:100',
            'airline_logo' => 'nullable|string|max:255',
            'destination' => 'required|string|max:100',
            'destination_code' => 'required|string|max:3',
            'origin' => 'nullable|string|max:100',
            'origin_code' => 'nullable|string|max:3',
            'scheduled_time' => 'required|date_format:H:i',
            'estimated_time' => 'nullable|date_format:H:i',
            'actual_time' => 'nullable|date_format:H:i',
            'gate' => 'nullable|string|max:10',
            'terminal' => 'nullable|string|max:10',
            'counter' => 'nullable|string|max:50',
            'status' => 'required|in:Scheduled,Check-in,Boarding,Gate Closed,Departed,Delayed,Cancelled,Landed',
            'remarks' => 'nullable|string',
            'aircraft_type' => 'nullable|string|max:50',
            'baggage_belt' => 'nullable|integer',
        ];
    }
}
