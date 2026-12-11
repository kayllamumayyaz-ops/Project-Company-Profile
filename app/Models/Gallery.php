<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Gallery extends Model
{
    protected $fillable = [
        'title',
        'category',
        'hotel_unit_id',
        'caption',
        'image',
    ];

    public function hotelUnit(): BelongsTo
    {
        return $this->belongsTo(HotelUnit::class, 'hotel_unit_id');
    }
}
