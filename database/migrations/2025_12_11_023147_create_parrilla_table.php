<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up()
{
    Schema::create('parrillas', function (Blueprint $table) {
        $table->id();
        $table->string('nombre');
        $table->date('fecha');
        $table->unsignedBigInteger('piloto_id');
        $table->unsignedBigInteger('escuderia_id');
        $table->integer('posicion');
        $table->timestamps();

        $table->foreign('piloto_id')->references('id')->on('pilotos')->onDelete('cascade');
        $table->foreign('escuderia_id')->references('id')->on('escuderias')->onDelete('cascade');
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
