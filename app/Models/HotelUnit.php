<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HotelUnit extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'brand',
        'city',
        'short_description',
        'description',
        'address',
        'phone',
        'image',
    ];

    public function services(): HasMany
    {
        return $this->hasMany(ServicePackage::class, 'hotel_unit_id');
    }

    public function galleries(): HasMany
    {
        return $this->hasMany(Gallery::class, 'hotel_unit_id');
    }
}
