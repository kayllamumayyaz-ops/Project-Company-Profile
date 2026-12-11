<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\CompanyProfile;
use App\Models\ContactMessage;
use App\Models\Gallery;
use App\Models\HotelUnit;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function home()
    {
        $profile = CompanyProfile::first();
        $hotels = HotelUnit::take(3)->get();
        $articles = Article::where('status', 'published')->orderByDesc('published_at')->take(3)->get();
        $galleryCount = Gallery::count();

        return view('home', compact('profile', 'hotels', 'articles', 'galleryCount'));
    }

    public function about()
    {
        $profile = CompanyProfile::first();
        return view('about', compact('profile'));
    }

    public function articles(Request $request)
    {
        $profile = CompanyProfile::first();
        $query = Article::where('status', 'published')->orderByDesc('published_at');

        if ($request->filled('category') && $request->category !== 'Semua') {
            $query->where('category', $request->category);
        }
        if ($request->filled('q')) {
            $q = $request->q;
            $query->where(function ($sub) use ($q) {
                $sub->where('title', 'like', "%{$q}%")
                    ->orWhere('summary', 'like', "%{$q}%");
            });
        }

        $articles = $query->get();
        $categories = Article::where('status', 'published')->select('category')->distinct()->pluck('category');

        return view('articles.index', compact('profile', 'articles', 'categories'));
    }

    public function articleDetail(string $slug)
    {
        $profile = CompanyProfile::first();
        $article = Article::where('slug', $slug)->where('status', 'published')->firstOrFail();

        return view('articles.detail', compact('profile', 'article'));
    }

    public function gallery(Request $request)
    {
        $profile = CompanyProfile::first();
        $query = Gallery::with('hotelUnit')->latest();
        if ($request->filled('category') && $request->category !== 'Semua') {
            $query->where('category', $request->category);
        }
        $items = $query->get();
        $categories = Gallery::select('category')->distinct()->pluck('category');

        return view('gallery.index', compact('profile', 'items', 'categories'));
    }

    public function contact(Request $request)
    {
        $profile = CompanyProfile::first();
        $hotels = HotelUnit::orderBy('name')->get();
        $selectedSubject = $request->query('subject', 'Pertanyaan Umum');

        return view('contact', compact('profile', 'hotels', 'selectedSubject'));
    }

    public function submitContact(Request $request)
    {
        $validated = $request->validate([
            'full_name' => ['required', 'min:2', 'max:120'],
            'email' => ['required', 'email'],
            'phone' => ['required', 'min:8', 'max:30'],
            'subject' => ['required', 'string', 'max:150'],
            'message' => ['required', 'min:10'],
        ], [
            'full_name.required' => 'Nama lengkap wajib diisi.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'phone.required' => 'Nomor telepon / WhatsApp wajib diisi.',
            'message.required' => 'Detail pesan atau acara wajib diisi.',
            'message.min' => 'Pesan minimal 10 karakter.',
        ]);

        ContactMessage::create($validated);

        return back()->with('success', 'Pesan & permintaan penawaran Anda berhasil dikirim. Tim MICE kami akan segera menghubungi Anda.');
    }
}
