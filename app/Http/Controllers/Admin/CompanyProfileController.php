<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CompanyProfile;
use Illuminate\Http\Request;

class CompanyProfileController extends Controller
{
    public function edit()
    {
        $profile = CompanyProfile::firstOrFail();
        return view('admin.profile.edit', compact('profile'));
    }

    public function update(Request $request)
    {
        $profile = CompanyProfile::firstOrFail();

        $validated = $request->validate([
            'company_name' => ['required', 'string', 'max:200'],
            'brand_mark' => ['required', 'string', 'max:100'],
            'hero_tagline' => ['required', 'string', 'max:150'],
            'hero_title' => ['required', 'string', 'max:200'],
            'hero_description' => ['required', 'string', 'min:20'],
            'about_title' => ['required', 'string', 'max:200'],
            'about_description' => ['required', 'string', 'min:20'],
            'about_experience_years' => ['required', 'string', 'max:60'],
            'vision' => ['required', 'string'],
            'mission' => ['required', 'string'],
            'address' => ['required', 'string'],
            'phone' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email'],
            'operating_hours' => ['required', 'string', 'max:150'],
            'stat_hotels' => ['required', 'string', 'max:20'],
            'stat_meeting_rooms' => ['required', 'string', 'max:20'],
            'stat_max_pax' => ['required', 'string', 'max:20'],
            'stat_guests' => ['required', 'string', 'max:20'],
            'hero_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'about_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('hero_image_file')) {
            $file = $request->file('hero_image_file');
            $filename = 'hero-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['hero_image'] = '/images/uploads/' . $filename;
        }

        if ($request->hasFile('about_image_file')) {
            $file = $request->file('about_image_file');
            $filename = 'about-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['about_image'] = '/images/uploads/' . $filename;
        }

        unset($validated['hero_image_file'], $validated['about_image_file']);
        $profile->update($validated);

        return back()->with('success', 'Profil perusahaan berhasil diperbarui.');
    }
}
