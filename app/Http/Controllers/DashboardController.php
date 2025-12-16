<?php

namespace App\Http\Controllers;

use App\Http\Controllers\DashboardController;

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');


class DashboardController extends Controller
{
    public function index()
    {
        return inertia('Dashboard', [
    'pilotosTotal' => Piloto::count(),
    'escuderiasTotal' => Escuderia::count(),
    'carrerasTotal' => Carrera::count(),
    'ultimaParrilla' => Parrilla::latest()->value('nombre'),
]);

    }
}
