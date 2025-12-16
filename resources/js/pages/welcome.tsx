import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
// Framer Motion removido

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="F1 Garage">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>

            {/* Fondo tipo garaje con parrilla de Fórmula 1 */}
            <div
className="min-h-screen w-full bg-cover bg-center bg-fixed flex flex-col items-center justify-center p-6"
style={{ backgroundImage: "url('/imagenes/f1_fondo.jpg')" }}
>
                <header className="w-full max-w-5xl flex justify-end mb-6 text-white drop-shadow-lg">
                    <nav className="flex items-center gap-4 text-lg">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="px-5 py-2 rounded bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="px-5 py-2 rounded bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition"
                                >
                                    Iniciar sesión
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register()}
                                        className="px-5 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition shadow-lg"
                                    >
                                        Crear cuenta
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </header>

                <main className="max-w-4xl w-full flex flex-col items-center text-center text-white drop-shadow-xl">
                    <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
                        Bienvenido al Garage de F1
                    </h1>

                    <p className="text-lg max-w-xl mb-8 animate-fade-in">
                        Tu zona de boxes, estrategia y parrilla. Afina tu equipo y arranca hacia la meta.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-fade-in-up">
                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl">
                            <h2 className="text-xl font-semibold mb-2">Pits</h2>
                            <p className="text-sm">Administra tu garage, pilotos y configuraciones.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl">
                            <h2 className="text-xl font-semibold mb-2">Parrilla</h2>
                            <p className="text-sm">Organiza tu estrategia de salida y rendimiento.</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl">
                            <h2 className="text-xl font-semibold mb-2">Escuderias</h2>
                            <p className="text-sm">Conoce a los equipos y su historia.</p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
