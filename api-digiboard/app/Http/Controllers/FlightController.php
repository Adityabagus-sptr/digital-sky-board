<?php

namespace App\Http\Controllers;

use App\Models\Flight;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FlightController extends Controller
{
    /**
     * Display a listing of flights.
     */
    public function index()
    {
        $flights = Flight::orderBy('scheduled_time', 'asc')
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $flights,
        ]);
    }

    /**
     * Store a newly created flight.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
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
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors(),
            ], 422);
        }

        $flight = Flight::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Flight created successfully',
            'data' => $flight,
        ], 201);
    }

    /**
     * Display the specified flight.
     */
    public function show($id)
    {
        $flight = Flight::find($id);

        if (!$flight) {
            return response()->json([
                'success' => false,
                'message' => 'Flight not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $flight,
        ]);
    }

    /**
     * Update the specified flight.
     */
    public function update(Request $request, $id)
    {
        $flight = Flight::find($id);

        if (!$flight) {
            return response()->json([
                'success' => false,
                'message' => 'Flight not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'flight_number' => 'sometimes|string|max:10',
            'airline_code' => 'sometimes|string|max:3',
            'airline_name' => 'sometimes|string|max:100',
            'airline_logo' => 'nullable|string|max:255',
            'destination' => 'sometimes|string|max:100',
            'destination_code' => 'sometimes|string|max:3',
            'origin' => 'nullable|string|max:100',
            'origin_code' => 'nullable|string|max:3',
            'scheduled_time' => 'sometimes|date_format:H:i',
            'estimated_time' => 'nullable|date_format:H:i',
            'actual_time' => 'nullable|date_format:H:i',
            'gate' => 'nullable|string|max:10',
            'terminal' => 'nullable|string|max:10',
            'counter' => 'nullable|string|max:50',
            'status' => 'sometimes|in:Scheduled,Check-in,Boarding,Gate Closed,Departed,Delayed,Cancelled,Landed',
            'remarks' => 'nullable|string',
            'aircraft_type' => 'nullable|string|max:50',
            'baggage_belt' => 'nullable|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors(),
            ], 422);
        }

        $flight->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Flight updated successfully',
            'data' => $flight,
        ]);
    }

    /**
     * Remove the specified flight.
     */
    public function destroy($id)
    {
        $flight = Flight::find($id);

        if (!$flight) {
            return response()->json([
                'success' => false,
                'message' => 'Flight not found',
            ], 404);
        }

        $flight->delete();

        return response()->json([
            'success' => true,
            'message' => 'Flight deleted successfully',
        ]);
    }
}
