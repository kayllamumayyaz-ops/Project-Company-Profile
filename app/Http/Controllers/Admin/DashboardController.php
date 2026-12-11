<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\ContactMessage;
use App\Models\Gallery;
use App\Models\HotelUnit;
use App\Models\ServicePackage;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'hotels' => HotelUnit::count(),
            'services' => ServicePackage::count(),
            'articles' => Article::count(),
            'published_articles' => Article::where('status', 'published')->count(),
            'gallery' => Gallery::count(),
            'messages' => ContactMessage::count(),
            'unread_messages' => ContactMessage::where('status', 'unread')->count(),
        ];

        $recentArticles = Article::orderByDesc('published_at')->take(5)->get();
        $recentMessages = ContactMessage::latest()->take(5)->get();

        return view('admin.dashboard', compact('stats', 'recentArticles', 'recentMessages'));
    }
}
