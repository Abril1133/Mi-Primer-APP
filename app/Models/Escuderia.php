<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Escuderia extends Model
{
    use HasFactory;

    protected $table = 'escuderias';

    protected $fillable = [
        'nombre',
        'pais',
        'jefe_equipo',
    ];

    // Una escudería tiene muchos pilotos
    public function pilotos()
    {
        return $this->hasMany(Piloto::class);
    }
}
