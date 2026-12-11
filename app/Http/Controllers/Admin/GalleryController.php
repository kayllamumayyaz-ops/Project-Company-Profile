<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use App\Models\HotelUnit;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class GalleryController extends Controller
{
    public function index()
    {
        $items = Gallery::with('hotelUnit')->latest()->get();
        return view('admin.gallery.index', compact('items'));
    }

    public function create()
    {
        $hotels = HotelUnit::orderBy('name')->get();
        return view('admin.gallery.form', ['item' => new Gallery(), 'hotels' => $hotels]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'min:3', 'max:160'],
            'category' => ['required', 'string', 'max:80'],
            'hotel_unit_id' => ['nullable', 'exists:hotel_units,id'],
            'caption' => ['required', 'min:8'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['title']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        } elseif (empty($validated['image'])) {
            return back()->withInput()->withErrors(['image_file' => 'Foto galeri wajib diunggah atau dipilih.']);
        }

        unset($validated['image_file']);
        Gallery::create($validated);

        return redirect()->route('admin.gallery.index')->with('success', 'Foto galeri berhasil ditambahkan.');
    }

    public function edit(Gallery $gallery)
    {
        $hotels = HotelUnit::orderBy('name')->get();
        return view('admin.gallery.form', ['item' => $gallery, 'hotels' => $hotels]);
    }

    public function update(Request $request, Gallery $gallery)
    {
        $validated = $request->validate([
            'title' => ['required', 'min:3', 'max:160'],
            'category' => ['required', 'string', 'max:80'],
            'hotel_unit_id' => ['nullable', 'exists:hotel_units,id'],
            'caption' => ['required', 'min:8'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['title']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        }

        unset($validated['image_file']);
        $gallery->update($validated);

        return redirect()->route('admin.gallery.index')->with('success', 'Foto galeri berhasil diperbarui.');
    }

    public function destroy(Gallery $gallery)
    {
        $gallery->delete();
        return redirect()->route('admin.gallery.index')->with('success', 'Foto galeri berhasil dihapus.');
    }
}
