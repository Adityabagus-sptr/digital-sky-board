<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('flights', function (Blueprint $table) {
            $table->id();
            
            // Flight Information (Sesuai Layout Bandara Asli)
            $table->string('flight_number', 10);           // Contoh: GA-123, JT-456
            $table->string('airline_code', 3);             // Contoh: GA, JT, QZ
            $table->string('airline_name', 100);           // Contoh: Garuda Indonesia
            $table->string('airline_logo', 255)->nullable(); // Path ke logo
            
            // Destination & Route
            $table->string('destination', 100);            // Contoh: Singapore (SIN)
            $table->string('destination_code', 3);         // Contoh: SIN, CGK, DPS
            $table->string('origin', 100)->default('Jakarta'); // Default origin
            $table->string('origin_code', 3)->default('CGK');
            
            // Time Information (Sesuai Display Bandara)
            $table->time('scheduled_time');                // STD - Scheduled Time Departure
            $table->time('estimated_time')->nullable();    // ETD - Estimated Time Departure
            $table->time('actual_time')->nullable();       // ATD - Actual Time Departure
            
            // Gate & Terminal
            $table->string('gate', 10)->nullable();        // Contoh: A12, B05, C3
            $table->string('terminal', 10)->default('T3'); // Contoh: T1, T2, T3
            $table->string('counter', 50)->nullable();     // Check-in Counter
            
            // Status (Sesuai Standard Bandara)
            $table->enum('status', [
                'Scheduled',    // Dijadwalkan
                'Check-in',     // Check-in dibuka
                'Boarding',     // Boarding
                'Gate Closed',  // Gate ditutup
                'Departed',     // Sudah berangkat
                'Delayed',      // Ditunda
                'Cancelled',    // Dibatalkan
                'Landed'        // Mendarat (untuk arrival)
            ])->default('Scheduled');
            
            // Additional Info
            $table->text('remarks')->nullable();           // Catatan tambahan
            $table->string('aircraft_type', 50)->nullable(); // Contoh: B737, A320
            $table->integer('baggage_belt')->nullable();   // Untuk arrival
            
            $table->timestamps();
            
            // Indexes untuk performance
            $table->index('flight_number');
            $table->index('status');
            $table->index('scheduled_time');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('flights');
    }
};
