<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\CompanyProfile;
use App\Models\HotelUnit;
use App\Models\ServicePackage;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $type = $request->query('type', 'services');
        $category = $request->query('category', 'all');

        $services = ServicePackage::with('hotelUnit')
            ->when($category !== 'all' && $type === 'services', fn ($q) => $q->where('category', $category))
            ->get();

        $articles = Article::orderByDesc('published_at')
            ->when($category !== 'all' && $type === 'articles', fn ($q) => $q->where('category', $category))
            ->get();

        $hotels = HotelUnit::orderBy('name')->get();

        return view('admin.reports.index', compact('type', 'category', 'services', 'articles', 'hotels'));
    }

    public function exportPdf(Request $request)
    {
        $type = $request->query('type', 'services');
        $category = $request->query('category', 'all');
        $profile = CompanyProfile::first();

        $services = ServicePackage::with('hotelUnit')
            ->when($category !== 'all' && $type === 'services', fn ($q) => $q->where('category', $category))
            ->get();

        $articles = Article::orderByDesc('published_at')
            ->when($category !== 'all' && $type === 'articles', fn ($q) => $q->where('category', $category))
            ->get();

        $hotels = HotelUnit::orderBy('name')->get();

        $pdf = Pdf::loadView('admin.reports.pdf', compact('type', 'category', 'profile', 'services', 'articles', 'hotels'))
            ->setPaper('a4', 'portrait');

        return $pdf->download("laporan-{$type}-parador.pdf");
    }
}
