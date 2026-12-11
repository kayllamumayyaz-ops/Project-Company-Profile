<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompanyProfile extends Model
{
    protected $fillable = [
        'company_name',
        'brand_mark',
        'hero_tagline',
        'hero_title',
        'hero_description',
        'hero_image',
        'about_title',
        'about_description',
        'about_experience_years',
        'about_image',
        'vision',
        'mission',
        'address',
        'phone',
        'email',
        'operating_hours',
        'stat_hotels',
        'stat_meeting_rooms',
        'stat_max_pax',
        'stat_guests',
    ];
}
