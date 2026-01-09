<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Flight extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'flight_number',
        'airline_code',
        'airline_name',
        'airline_logo',
        'destination',
        'destination_code',
        'origin',
        'origin_code',
        'scheduled_time',
        'estimated_time',
        'actual_time',
        'gate',
        'terminal',
        'counter',
        'status',
        'remarks',
        'aircraft_type',
        'baggage_belt',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'scheduled_time' => 'datetime:H:i',
        'estimated_time' => 'datetime:H:i',
        'actual_time' => 'datetime:H:i',
    ];

    /**
     * Get the full airline logo URL.
     *
     * @return string|null
     */
    public function getAirlineLogoUrlAttribute()
    {
        if ($this->airline_logo) {
            return config('app.assets_url') . $this->airline_logo;
        }
        return null;
    }
}
