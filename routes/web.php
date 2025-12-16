<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ParrillaController;
use App\Http\Controllers\PilotoController;
use App\Http\Controllers\EscuderiaController;
use App\Models\Piloto;
use App\Models\Escuderia;
use App\Models\Parrilla;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
});

// ================= DASHBOARD =================
Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', function () {
        return Inertia::render('dashboard', [
            'pilotosTotal'    => Piloto::count(),
            'escuderiasTotal' => Escuderia::count(),
            'carrerasTotal'   => Parrilla::count(),
        ]);
    });

    // ================= PILOTOS =================
    Route::get('/pilotos', [PilotoController::class, 'index']);
    Route::post('/pilotos', [PilotoController::class, 'store']);
    Route::put('/pilotos/{piloto}', [PilotoController::class, 'update']);
    Route::delete('/pilotos/{piloto}', [PilotoController::class, 'destroy']);

    // ================= ESCUDERIAS =================
    Route::resource('escuderias', EscuderiaController::class);

    // ================= PARRILLA =================
    Route::get('/parrilla', [ParrillaController::class, 'index']);
    Route::get('/parrilla/create', [ParrillaController::class, 'create']);
    Route::post('/parrilla', [ParrillaController::class, 'store']);
    Route::put('/parrilla/{parrilla}', [ParrillaController::class, 'update']);
    Route::delete('/parrilla/{parrilla}', [ParrillaController::class, 'destroy']);
});

require __DIR__.'/settings.php';
