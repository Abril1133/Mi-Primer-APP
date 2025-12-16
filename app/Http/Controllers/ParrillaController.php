<?php

namespace App\Http\Controllers;

use App\Models\Parrilla;
use App\Models\Piloto;
use App\Models\Escuderia;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ParrillaController extends Controller
{
    public function index()
    {
        return Inertia::render('Parrilla/Index', [
            'parrillas'  => Parrilla::with(['piloto', 'escuderia'])->get(),
            'pilotos'    => Piloto::all(),
            'escuderias' => Escuderia::all(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Parrilla/Create', [
            'pilotos'    => Piloto::all(),
            'escuderias' => Escuderia::all(),
        ]);
    }

    public function store(Request $request)
    {
        Parrilla::create($request->validate([
            'nombre'        => 'required',
            'fecha'         => 'required|date',
            'posicion'      => 'required|integer',
            'piloto_id'     => 'required|exists:pilotos,id',
            'escuderia_id'  => 'required|exists:escuderias,id',
        ]));

        return redirect('/parrilla');
    }

    public function update(Request $request, Parrilla $parrilla)
    {
        $parrilla->update($request->validate([
            'nombre'        => 'required',
            'fecha'         => 'required|date',
            'posicion'      => 'required|integer',
            'piloto_id'     => 'required|exists:pilotos,id',
            'escuderia_id'  => 'required|exists:escuderias,id',
        ]));

        return redirect('/parrilla');
    }

    public function destroy(Parrilla $parrilla)
    {
        $parrilla->delete();

        return redirect('/parrilla');
    }
}
