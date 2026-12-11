<?php

use App\Http\Controllers\Admin\ArticleController;
use App\Http\Controllers\Admin\CompanyProfileController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\GalleryController;
use App\Http\Controllers\Admin\HotelUnitController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\ServicePackageController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MeetingEventController;
use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

// Halaman Publik
Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/about', [PublicController::class, 'about'])->name('about');
Route::get('/meeting-events', [MeetingEventController::class, 'index'])->name('meeting-events');
Route::get('/meeting-events/{slug}', [MeetingEventController::class, 'hotelDetail'])->name('hotel.detail');
Route::get('/articles', [PublicController::class, 'articles'])->name('articles');
Route::get('/articles/{slug}', [PublicController::class, 'articleDetail'])->name('article.detail');
Route::get('/gallery', [PublicController::class, 'gallery'])->name('gallery');
Route::get('/contact', [PublicController::class, 'contact'])->name('contact');
Route::post('/contact', [PublicController::class, 'submitContact'])->name('contact.submit');

// Autentikasi Admin
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->name('login.post');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Halaman Admin
Route::prefix('admin')->name('admin.')->middleware('admin.auth')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/profile', [CompanyProfileController::class, 'edit'])->name('profile.edit');
    Route::put('/profile', [CompanyProfileController::class, 'update'])->name('profile.update');

    Route::resource('hotels', HotelUnitController::class)->except(['show']);
    Route::resource('services', ServicePackageController::class)->except(['show']);
    Route::resource('articles', ArticleController::class)->except(['show']);
    Route::resource('gallery', GalleryController::class)->except(['show']);

    Route::get('/messages', [ContactMessageController::class, 'index'])->name('messages.index');
    Route::patch('/messages/{message}', [ContactMessageController::class, 'updateStatus'])->name('messages.status');
    Route::delete('/messages/{message}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');

    Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
    Route::get('/reports/pdf', [ReportController::class, 'exportPdf'])->name('reports.pdf');
});
