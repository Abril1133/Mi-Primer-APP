import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ pilotosTotal = 0, escuderiasTotal = 0, carrerasTotal = 0, ultimaParrilla = null }) {
    return (
        <AppLayout>
            <Head title="Dashboard F1" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 bg-black text-white">

                <h1 className="text-4xl font-bold text-red-600 tracking-wide">
                    🏎️ Panel de Control — F1 Garage
                </h1>

                {/* GRID PRINCIPAL */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                    {/* Tarjeta: Pilotos */}
                    <div className="p-6 rounded-xl border border-red-600 bg-black/40 shadow-lg">
                        <p className="text-xl font-semibold">👨‍✈️ Total de Pilotos</p>
                        <h2 className="text-4xl font-bold mt-2 text-red-500">
                            {pilotosTotal}
                        </h2>
                    </div>

                    {/* Tarjeta: Escuderías */}
                    <div className="p-6 rounded-xl border border-red-600 bg-black/40 shadow-lg">
                        <p className="text-xl font-semibold">🏁 Total de Escuderías</p>
                        <h2 className="text-4xl font-bold mt-2 text-red-500">
                            {escuderiasTotal}
                        </h2>
                    </div>

                    {/* Tarjeta: Carreras */}
                    <div className="p-6 rounded-xl border border-red-600 bg-black/40 shadow-lg">
                        <p className="text-xl font-semibold">⏱️ Carreras cargadas</p>
                        <h2 className="text-4xl font-bold mt-2 text-red-500">
                            {carrerasTotal}
                        </h2>
                    </div>

                    {/* Tarjeta: Última parrilla */}
                    <div className="p-6 rounded-xl border border-red-600 bg-black/40 shadow-lg">
                        <p className="text-xl font-semibold">📊 Última parrilla generada</p>

                        {ultimaParrilla ? (
                            <h2 className="text-2xl font-bold mt-2 text-red-500">
                                {ultimaParrilla}
                            </h2>
                        ) : (
                            <p className="text-sm opacity-70 mt-2">
                                No hay una parrilla registrada aún.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
