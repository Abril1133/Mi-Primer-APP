import React from 'react';
import Form from './Form';
import { router } from '@inertiajs/react';

export default function Create() {
  const handleSubmit = (data: { nombre: string; pais: string; jefe_equipo?: string }) => {
    router.post('/escuderias', data);
  };

  return <Form onSubmit={handleSubmit} submitLabel="Crear Escudería" />;
}