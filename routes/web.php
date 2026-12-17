<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\OrderController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'site/home')->name('home');
Route::inertia('services', 'site/services')->name('services');
Route::inertia('shops', 'site/shops')->name('shops');
// The same shops as in resources/js/site/content.ts.
Route::get('shops/{shop}', fn (string $shop) => Inertia::render('site/shop', ['slug' => $shop]))
    ->whereIn('shop', ['abbasi-chicken-shop'])
    ->name('shops.show');
Route::inertia('about', 'site/about')->name('about');
Route::inertia('contact', 'site/contact')->name('contact');
Route::post('contact', [ContactController::class, 'store'])->middleware('throttle:5,1')->name('contact.store');
Route::post('order', [OrderController::class, 'store'])->middleware('throttle:10,1')->name('order.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
