<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'author',
        'summary',
        'content',
        'image',
        'published_at',
        'status',
    ];
}
