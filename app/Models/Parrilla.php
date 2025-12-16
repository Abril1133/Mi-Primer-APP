<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Parrilla extends Model
{
    protected $fillable = [
        'nombre',
        'fecha',
        'posicion',
        'piloto_id',
        'escuderia_id',
    ];

    public function piloto()
    {
        return $this->belongsTo(Piloto::class);
    }

    public function escuderia()
    {
        return $this->belongsTo(Escuderia::class);
    }
}