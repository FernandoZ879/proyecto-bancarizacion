import React, { useState } from 'react';
import { User, Lock, FileText, AlertCircle } from 'lucide-react';
import { STYLES, VALID_NITS } from '../../utils/constants';
import introVideo from '../../assets/logoPrata-intro.webm';
import introPoster from '../../assets/logoPrata-poster.webp';

export default function LoginScreen({ onLogin }) {
    const [nit, setNit] = useState('');
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!VALID_NITS.includes(nit)) {
            setError('El NIT ingresado no se encuentra habilitado o registrado.');
            return;
        }
        if (!usuario || !password) {
            setError('Debe ingresar usuario y contraseña.');
            return;
        }
        onLogin(nit, usuario);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#003366] bg-[url('https://www.impuestos.gob.bo/images/fondo_siat.jpg')] bg-cover bg-center bg-no-repeat bg-blend-multiply relative">
            <div className="absolute inset-0 bg-[#003366] opacity-80"></div>
            <div className="bg-white rounded-xl shadow-2xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden m-4 z-10 animate-fade-in-up">

                {/* COLUMNA IZQUIERDA (VIDEO Y TÍTULO) */}
                <div className="md:w-1/2 bg-gradient-to-br from-[#003366] to-[#005599] p-12 flex flex-col justify-center items-center text-white text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

                    {/* VIDEO DE INTRODUCCIÓN CON POSTER */}
                    <div className="bg-white p-2 rounded-full mb-8 shadow-xl z-10 w-40 h-40 flex items-center justify-center overflow-hidden">
                        <video
                            src={introVideo}
                            poster={introPoster}
                            autoPlay
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* TÍTULO DE LA EMPRESA */}
                    <h2 className="text-3xl font-extrabold mb-4 tracking-tight z-10 uppercase">
                        EMPRESA MINERA PRATA S.R.L.
                    </h2>
                    <p className="text-blue-100 text-sm max-w-xs z-10">
                        Sistema Integrado de Administración Tributaria. Gestione sus obligaciones de manera rápida y segura.
                    </p>
                </div>

                {/* COLUMNA DERECHA (FORMULARIO) */}
                <div className="md:w-1/2 p-10 bg-white">
                    <h3 className="text-2xl font-bold text-[#003366] mb-8 border-b-2 border-yellow-400 pb-2 inline-block">Iniciar Sesión</h3>
                    {error && (
                        <div className="mb-6 bg-red-50 border-l-4 border-red-500 text-red-700 p-4 text-xs font-bold flex items-center rounded-r shadow-sm">
                            <AlertCircle size={18} className="mr-3 shrink-0" />
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className={STYLES.label}>NIT / CI / CEX</label>
                            <div className="relative group">
                                <FileText className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input type="text" className={`${STYLES.input} pl-10 h-10`} placeholder="Ingrese su NIT" value={nit} onChange={(e) => setNit(e.target.value)} />
                            </div>
                        </div>
                        <div>
                            <label className={STYLES.label}>Usuario</label>
                            <div className="relative group">
                                <User className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input type="text" className={`${STYLES.input} pl-10 h-10`} placeholder="Nombre de usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} />
                            </div>
                        </div>
                        <div>
                            <label className={STYLES.label}>Contraseña</label>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input type="password" className={`${STYLES.input} pl-10 h-10`} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </div>
                        </div>
                        <div className="pt-6">
                            <button type="submit" className="w-full bg-[#003366] hover:bg-[#002244] text-white font-bold py-3 px-4 rounded shadow-lg transition duration-200 transform hover:-translate-y-0.5">INGRESAR AL SISTEMA</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
