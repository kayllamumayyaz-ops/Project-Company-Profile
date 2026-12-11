<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HotelUnit;
use App\Models\ServicePackage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ServicePackageController extends Controller
{
    public function index()
    {
        $services = ServicePackage::with('hotelUnit')->latest()->get();
        return view('admin.services.index', compact('services'));
    }

    public function create()
    {
        $hotels = HotelUnit::orderBy('name')->get();
        return view('admin.services.form', ['service' => new ServicePackage(), 'hotels' => $hotels]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'hotel_unit_id' => ['required', 'exists:hotel_units,id'],
            'title' => ['required', 'min:3', 'max:180'],
            'category' => ['required', 'string', 'max:80'],
            'capacity_pax' => ['required', 'integer', 'min:1'],
            'price_start' => ['required', 'integer', 'min:0'],
            'summary' => ['required', 'min:10'],
            'description' => ['required', 'min:20'],
            'facilities' => ['nullable', 'string'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['title']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        } elseif (empty($validated['image'])) {
            return back()->withInput()->withErrors(['image_file' => 'Gambar layanan wajib diunggah atau dipilih.']);
        }

        $validated['slug'] = Str::slug($validated['title']) . '-' . substr((string) time(), -4);
        $validated['is_featured'] = $request->boolean('is_featured');
        unset($validated['image_file']);

        ServicePackage::create($validated);

        return redirect()->route('admin.services.index')->with('success', 'Produk & layanan MICE berhasil ditambahkan.');
    }

    public function edit(ServicePackage $service)
    {
        $hotels = HotelUnit::orderBy('name')->get();
        return view('admin.services.form', compact('service', 'hotels'));
    }

    public function update(Request $request, ServicePackage $service)
    {
        $validated = $request->validate([
            'hotel_unit_id' => ['required', 'exists:hotel_units,id'],
            'title' => ['required', 'min:3', 'max:180'],
            'category' => ['required', 'string', 'max:80'],
            'capacity_pax' => ['required', 'integer', 'min:1'],
            'price_start' => ['required', 'integer', 'min:0'],
            'summary' => ['required', 'min:10'],
            'description' => ['required', 'min:20'],
            'facilities' => ['nullable', 'string'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['title']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        }

        $validated['is_featured'] = $request->boolean('is_featured');
        unset($validated['image_file']);

        $service->update($validated);

        return redirect()->route('admin.services.index')->with('success', 'Produk & layanan MICE berhasil diperbarui.');
    }

    public function destroy(ServicePackage $service)
    {
        $service->delete();
        return redirect()->route('admin.services.index')->with('success', 'Produk & layanan berhasil dihapus.');
    }
}
