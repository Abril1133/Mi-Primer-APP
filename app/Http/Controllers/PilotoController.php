<?php

namespace App\Http\Controllers;

use App\Models\Piloto;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PilotoController extends Controller
{
    public function index()
    {
        $pilotos = Piloto::all();
        return Inertia::render('Pilotos/Index', compact('pilotos'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|unique:pilotos,nombre',
            'pais' => 'required',
            'fecha_nacimiento' => 'nullable|date',
        ]);

        Piloto::create($request->all());
        return redirect('/pilotos');
    }

    public function update(Request $request, Piloto $piloto)
    {
        $request->validate([
            'nombre' => 'required|unique:pilotos,nombre,' . $piloto->id,
            'pais' => 'required',
            'fecha_nacimiento' => 'nullable|date',
        ]);

        $piloto->update($request->all());
        return redirect('/pilotos');
    }

    public function destroy(Piloto $piloto)
    {
        $piloto->delete();
        return redirect('/pilotos');
    }
}
