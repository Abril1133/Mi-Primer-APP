import React from 'react';
import Form from './Form';
import { router } from '@inertiajs/react';

export default function Edit({ escuderia }: { escuderia: any }) {
  const handleSubmit = (data: { nombre: string; pais: string; jefe_equipo?: string }) => {
    router.put(`/escuderias/${escuderia.id}`, data);
  };

  return <Form initialData={escuderia} onSubmit={handleSubmit} submitLabel="Actualizar Escudería" />;
}
