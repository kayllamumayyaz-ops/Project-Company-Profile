<?php

namespace App\Http\Controllers;

use App\Models\CompanyProfile;
use App\Models\HotelUnit;
use Illuminate\Http\Request;

class MeetingEventController extends Controller
{
    public function index(Request $request)
    {
        $profile = CompanyProfile::first();
        $query = HotelUnit::withCount('services');

        if ($request->filled('brand') && $request->brand !== 'Semua') {
            $query->where('brand', $request->brand);
        }

        if ($request->filled('q')) {
            $q = $request->q;
            $query->where(function ($sub) use ($q) {
                $sub->where('name', 'like', "%{$q}%")
                    ->orWhere('city', 'like', "%{$q}%");
            });
        }

        $hotels = $query->get();
        $brands = HotelUnit::select('brand')->distinct()->pluck('brand');

        return view('meeting_events.index', compact('profile', 'hotels', 'brands'));
    }

    public function hotelDetail(string $slug)
    {
        $profile = CompanyProfile::first();
        $hotel = HotelUnit::where('slug', $slug)
            ->orWhere('name', $slug)
            ->with('services')
            ->firstOrFail();

        return view('meeting_events.hotel_detail', compact('profile', 'hotel'));
    }
}
