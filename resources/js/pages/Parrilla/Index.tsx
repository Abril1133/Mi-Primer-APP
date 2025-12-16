import { useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
} from "@/components/ui/table";

interface Piloto {
    id: number;
    nombre: string;
}

interface Escuderia {
    id: number;
    nombre: string;
}

interface Parrilla {
    id: number;
    nombre: string;
    fecha: string;
    posicion: number;
    piloto: Piloto;
    escuderia: Escuderia;
}

interface PageProps {
    parrillas: Parrilla[];
    pilotos: Piloto[];
    escuderias: Escuderia[];
}

export default function Index() {
    const { parrillas, pilotos, escuderias } = usePage<PageProps>().props;
    const [editing, setEditing] = useState<number | null>(null);

    const { data, setData, post, put, delete: destroy, processing, reset } =
        useForm({
            nombre: "",
            fecha: "",
            posicion: "",
            piloto_id: "",
            escuderia_id: "",
        });

    const submit = () => {
        if (editing) {
            put(`/parrilla/${editing}`, {
                onSuccess: () => reset(),
            });
        } else {
            post("/parrilla", {
                onSuccess: () => reset(),
            });
        }
    };

    return (
        <>
            <Head title="Parrilla" />

            <div className="p-6 space-y-6 bg-black min-h-screen text-white">
                <h1 className="text-3xl font-bold">Gestión de Parrilla</h1>

                {/* FORM */}
                <div className="bg-white/5 p-6 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="GP. Qatar" onChange={e => setData("nombre", e.target.value)} />
                        <Input type="date" onChange={e => setData("fecha", e.target.value)} />

                        <select onChange={e => setData("piloto_id", e.target.value)}>
                            <option value="">Piloto</option>
                            {pilotos.map(p => (
                                <option key={p.id} value={p.id}>{p.nombre}</option>
                            ))}
                        </select>

                        <select onChange={e => setData("escuderia_id", e.target.value)}>
                            <option value="">Escudería</option>
                            {escuderias.map(e => (
                                <option key={e.id} value={e.id}>{e.nombre}</option>
                            ))}
                        </select>

                        <Input type="number" placeholder="Posición" onChange={e => setData("posicion", e.target.value)} />
                    </div>

                    <Button className="mt-4 bg-red-600" onClick={submit} disabled={processing}>
                        Guardar
                    </Button>
                </div>

                {/* TABLE */}
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nombre</TableCell>
                            <TableCell>Piloto</TableCell>
                            <TableCell>Escudería</TableCell>
                            <TableCell>Posición</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {parrillas.map(p => (
                            <TableRow key={p.id}>
                                <TableCell>{p.nombre}</TableCell>
                                <TableCell>{p.piloto?.nombre}</TableCell>
                                <TableCell>{p.escuderia?.nombre}</TableCell>
                                <TableCell>{p.posicion}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </>
    );
}