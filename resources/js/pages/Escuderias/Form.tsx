import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface EscuderiaFormProps {
  initialData?: {
    nombre?: string;
    pais?: string;
    jefe_equipo?: string;
  };
  onSubmit: (data: {
    nombre: string;
    pais: string;
    jefe_equipo?: string;
  }) => void;
  submitLabel?: string;
}

export default function Form({
  initialData = {},
  onSubmit,
  submitLabel = 'Guardar',
}: EscuderiaFormProps) {
  const [form, setForm] = useState({
    nombre: initialData.nombre || '',
    pais: initialData.pais || '',
    jefe_equipo: initialData.jefe_equipo || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <Input
          id="nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="pais">País</Label>
        <Input
          id="pais"
          value={form.pais}
          onChange={(e) => setForm({ ...form, pais: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="jefe_equipo">Jefe de Equipo</Label>
        <Input
          id="jefe_equipo"
          value={form.jefe_equipo}
          onChange={(e) => setForm({ ...form, jefe_equipo: e.target.value })}
        />
      </div>

      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
