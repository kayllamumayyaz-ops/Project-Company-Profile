<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ServicePackage extends Model
{
    protected $fillable = [
        'hotel_unit_id',
        'title',
        'slug',
        'category',
        'capacity_pax',
        'price_start',
        'summary',
        'description',
        'facilities',
        'image',
        'is_featured',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
    ];

    public function hotelUnit(): BelongsTo
    {
        return $this->belongsTo(HotelUnit::class, 'hotel_unit_id');
    }
}
