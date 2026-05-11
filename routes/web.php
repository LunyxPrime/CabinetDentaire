<?php

use Illuminate\Support\Facades\Route;

// Route pour l'accueil → SPA React (Dashboard)
Route::get('/', function () {
    return view('app');
});

// Toutes les autres routes frontend → la SPA React
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
