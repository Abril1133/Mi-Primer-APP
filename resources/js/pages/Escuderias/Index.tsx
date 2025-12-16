import { useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableHead, TableRow, TableCell, TableBody } from "@/components/ui/table";

// ========= TIPOS ========= //

interface Escuderia {
  id: number;
  Nombre: string;
  Pais: string;
  Jefe_equipo?: string;
}

interface PageProps {
  escuderias: Escuderia[];
}

// ========= COMPONENTE PRINCIPAL ========= //
export default function Index() {
  const { escuderias } = usePage<PageProps>().props;

  const [editing, setEditing] = useState<number | null>(null);

  const { data, setData, post, put, delete: destroy, reset, processing } = useForm({
    nombre: "",
    pais: "",
    jefe_equipo: "",
  });

  const openCreate = () => {
    reset();
    setEditing(null);
  };

  const openEdit = (escuderia: Escuderia) => {
    setData({
      Nombre: escuderia.Nombre,
      Pais: escuderia.Pais,
      Jefe_equipo: escuderia.Jefe_equipo || "",
    });
    setEditing(escuderia.id);
  };

  const submit = () => {
    if (editing) {
      put(`/escuderias/${editing}`, { onSuccess: () => reset() });
    } else {
      post("/escuderias", { onSuccess: () => reset() });
    }
  };

  const remove = (id: number) => {
    if (confirm("¿Seguro que deseas eliminar esta escudería?")) {
      destroy(`/escuderias/${id}`);
    }
  };

  return (
    <div className="p-6 space-y-6 bg-black min-h-screen text-white">
      <Head title="Escuderías" />

      <h1 className="text-3xl font-bold mb-4">Gestión de Escuderías</h1>

      {/* Botón para crear */}
      <Button className="bg-red-600 hover:bg-red-700" onClick={openCreate}>
        + Nueva Escudería
      </Button>

      {/* Formulario */}
      <div className="border p-5 rounded-lg shadow bg-white/5 backdrop-blur text-white mt-4">
        <h2 className="text-xl font-semibold mb-4">
          {editing ? "Editar Escudería" : "Crear Escudería"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>Nombre</Label>
            <Input
              value={data.nombre}
              onChange={(e) => setData("nombre", e.target.value)}
              placeholder="Ej. Red Bull Racing"
            />
          </div>

          <div>
            <Label>País</Label>
            <Input
              value={data.pais}
              onChange={(e) => setData("pais", e.target.value)}
              placeholder="Ej. Austria"
            />
          </div>

          <div>
            <Label>Jefe de Equipo</Label>
            <Input
              value={data.jefe_equipo}
              onChange={(e) => setData("jefe_equipo", e.target.value)}
              placeholder="Ej. Christian Horner"
            />
          </div>
        </div>

        <Button
          className="mt-4 bg-red-600 hover:bg-red-700"
          onClick={submit}
          disabled={processing}
        >
          Guardar
        </Button>
      </div>

      {/* Tabla */}
      <div className="border p-5 rounded-lg shadow bg-black/30 backdrop-blur text-white">
        <h2 className="text-xl font-semibold mb-4">Escuderías Registradas</h2>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>País</TableCell>
              <TableCell>Jefe de Equipo</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {escuderias.map((e) => (
              <TableRow key={e.id}>
                <TableCell>{e.Nombre}</TableCell>
                <TableCell>{e.Pais}</TableCell>
                <TableCell>{e.Jefe_equipo || "-"}</TableCell>
                <TableCell className="space-x-2">
                  <Button
                    onClick={() => openEdit(e)}
                    className="bg-gray-700 hover:bg-gray-800"
                  >
                    Editar
                  </Button>
                  <Button
                    onClick={() => remove(e.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Eliminar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
