import { useForm } from '@inertiajs/react';

interface Props {
    pilotos: { id: number; nombre: string }[];
    escuderias: { id: number; nombre: string }[];
}

export default function Create({ pilotos, escuderias }: Props) {

    const { data, setData, post, processing, errors } = useForm({
        piloto_id: '',
        escuderia_id: '',
        posicion: '',
    });

    return (
        <div className="p-6">
            <h1 className="text-xl mb-4">Registrar en Parrilla</h1>

            <form onSubmit={(e) => { 
                e.preventDefault(); 
                post('/parrilla');
            }}>
                
                {/* SELECT ESCUDERÍA */}
                <label className="block mb-2">Escudería</label>
                <select
                    value={data.escuderia_id}
                    onChange={(e) => setData('escuderia_id', e.target.value)}
                    className="w-full bg-gray-800 text-white p-2 rounded"
                >
                    <option value="">Seleccionar...</option>

                    {escuderias.map((e) => (
                        <option key={e.id} value={e.id}>
                            {e.nombre}
                        </option>
                    ))}
                </select>
                {errors.escuderia_id && <div className="text-red-500">{errors.escuderia_id}</div>}

                {/* SELECT PILOTO */}
                <label className="block mt-4 mb-2">Piloto</label>
                <select
                    value={data.piloto_id}
                    onChange={(e) => setData('piloto_id', e.target.value)}
                    className="w-full bg-gray-800 text-white p-2 rounded"
                >
                    <option value="">Seleccionar...</option>

                    {pilotos.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.nombre}
                        </option>
                    ))}
                </select>
                {errors.piloto_id && <div className="text-red-500">{errors.piloto_id}</div>}

                <button
                    type="submit"
                    className="mt-6 bg-red-600 px-4 py-2 rounded text-white"
                    disabled={processing}
                >
                    Guardar
                </button>
            </form>
        </div>
    );
}
