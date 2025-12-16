import { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableHead, TableRow, TableCell, TableBody } from "@/components/ui/table";

// ========= TIPOS ========= //

interface Piloto {
    id: number;
    nombre: string;
    pais: string;
    fecha_nacimiento?: string;
}

interface PageProps {
    pilotos: Piloto[];
}

// ========= COMPONENTE ========= //

export default function Index() {
    const { pilotos } = usePage<PageProps>().props;

    const [editing, setEditing] = useState<number | null>(null);

    const { data, setData, post, put, delete: destroy, reset, processing } = useForm({
        nombre: "",
        pais: "",
        fecha_nacimiento: "",
    });

    const openCreate = () => {
        reset();
        setEditing(null);
    };

    const openEdit = (piloto: Piloto) => {
        setData({
            nombre: piloto.nombre,
            pais: piloto.pais,
            fecha_nacimiento: piloto.fecha_nacimiento || "",
        });
        setEditing(piloto.id);
    };

    const submit = () => {
        if (editing) {
            put(`/pilotos/${editing}`, { onSuccess: () => reset() });
        } else {
            post("/pilotos", { onSuccess: () => reset() });
        }
    };

    const remove = (id: number) => {
        if (confirm("¿Seguro que deseas eliminar este piloto?")) {
            destroy(`/pilotos/${id}`);
        }
    };

    return (
        <div className="p-6 space-y-6 bg-black min-h-screen text-white">
            <h1 className="text-3xl font-bold mb-4">Gestión de Pilotos</h1>

            <Button className="bg-red-600 hover:bg-red-700" onClick={openCreate}>
                + Nuevo Piloto
            </Button>

            {/* Formulario */}
            <div className="border p-5 rounded-lg shadow bg-white/5 backdrop-blur text-white mt-4">
                <h2 className="text-xl font-semibold mb-4">
                    {editing ? "Editar Piloto" : "Crear Piloto"}
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <Label>Nombre</Label>
                        <Input
                            value={data.nombre}
                            onChange={(e) => setData("nombre", e.target.value)}
                            placeholder="Ej. Max Verstappen"
                        />
                    </div>

                    <div>
                        <Label>País</Label>
                        <Input
                            value={data.pais}
                            onChange={(e) => setData("pais", e.target.value)}
                            placeholder="Ej. Países Bajos"
                        />
                    </div>

                    <div>
                        <Label>Fecha de Nacimiento</Label>
                        <Input
                            type="date"
                            value={data.fecha_nacimiento}
                            onChange={(e) => setData("fecha_nacimiento", e.target.value)}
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
                <h2 className="text-xl font-semibold mb-4">Pilotos Registrados</h2>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nombre</TableCell>
                            <TableCell>País</TableCell>
                            <TableCell>Fecha de Nacimiento</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {pilotos.map((p) => (
                            <TableRow key={p.id}>
                                <TableCell>{p.nombre}</TableCell>
                                <TableCell>{p.pais}</TableCell>
                                <TableCell>{p.fecha_nacimiento || "-"}</TableCell>
                                <TableCell className="space-x-2">
                                    <Button
                                        onClick={() => openEdit(p)}
                                        className="bg-gray-700 hover:bg-gray-800"
                                    >
                                        Editar
                                    </Button>
                                    <Button
                                        onClick={() => remove(p.id)}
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
