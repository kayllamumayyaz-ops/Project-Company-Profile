<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HotelUnit;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class HotelUnitController extends Controller
{
    public function index()
    {
        $hotels = HotelUnit::latest()->get();
        return view('admin.hotels.index', compact('hotels'));
    }

    public function create()
    {
        return view('admin.hotels.form', ['hotel' => new HotelUnit()]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'min:3', 'max:160'],
            'brand' => ['required', 'string', 'max:100'],
            'city' => ['required', 'string', 'max:120'],
            'short_description' => ['required', 'min:10'],
            'description' => ['nullable', 'string'],
            'address' => ['required', 'string'],
            'phone' => ['required', 'string', 'max:50'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['name']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        } elseif (empty($validated['image'])) {
            return back()->withInput()->withErrors(['image_file' => 'Gambar unit hotel wajib diunggah atau dipilih.']);
        }

        $validated['slug'] = Str::slug($validated['name']);
        $validated['description'] = $validated['description'] ?: $validated['short_description'];
        unset($validated['image_file']);

        HotelUnit::create($validated);

        return redirect()->route('admin.hotels.index')->with('success', 'Unit hotel berhasil ditambahkan.');
    }

    public function edit(HotelUnit $hotel)
    {
        return view('admin.hotels.form', compact('hotel'));
    }

    public function update(Request $request, HotelUnit $hotel)
    {
        $validated = $request->validate([
            'name' => ['required', 'min:3', 'max:160'],
            'brand' => ['required', 'string', 'max:100'],
            'city' => ['required', 'string', 'max:120'],
            'short_description' => ['required', 'min:10'],
            'description' => ['nullable', 'string'],
            'address' => ['required', 'string'],
            'phone' => ['required', 'string', 'max:50'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['name']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        }

        $validated['slug'] = Str::slug($validated['name']);
        $validated['description'] = $validated['description'] ?: $validated['short_description'];
        unset($validated['image_file']);

        $hotel->update($validated);

        return redirect()->route('admin.hotels.index')->with('success', 'Unit hotel berhasil diperbarui.');
    }

    public function destroy(HotelUnit $hotel)
    {
        $hotel->delete();
        return redirect()->route('admin.hotels.index')->with('success', 'Unit hotel berhasil dihapus.');
    }
}
