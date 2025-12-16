<?php

namespace App\Http\Controllers;

use App\Models\Escuderia;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EscuderiaController extends Controller
{
    public function index()
    {
        $escuderias = Escuderia::all();
        return Inertia::render('Escuderias/Index', compact('escuderias'));
    }

    public function create()
    {
        return Inertia::render('Escuderias/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|unique:escuderias,nombre',
            'pais' => 'required',
            'jefe_equipo' => 'nullable',
        ]);

        Escuderia::create($request->all());
        return redirect()->route('escuderias.index');
    }

    public function edit(Escuderia $escuderia)
    {
        return Inertia::render('Escuderias/Edit', compact('escuderia'));
    }

    public function update(Request $request, Escuderia $escuderia)
    {
        $request->validate([
            'nombre' => 'required|unique:escuderias,nombre,' . $escuderia->id,
            'pais' => 'required',
            'jefe_equipo' => 'nullable',
        ]);

        $escuderia->update($request->all());
        return redirect()->route('escuderias.index');
    }

    public function destroy(Escuderia $escuderia)
    {
        $escuderia->delete();
        return redirect()->route('escuderias.index');
    }
}
