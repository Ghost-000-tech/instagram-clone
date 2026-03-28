import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/sdkfirebase';
import { signInWithGoogle } from '../firebase/authgoogle';
import { ChevronLeft } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Por favor llena todos los campos.');
      return;
    }
    
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
      setError('Credenciales inválidas. Verifica tu correo y contraseña.');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error("Error logging in with Google:", err);
      if (err.code === 'auth/unauthorized-domain') {
        setError('El dominio actual no está autorizado en Firebase. Revisa la consola de Firebase.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError('El inicio de sesión fue cancelado (ventana cerrada).');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('El inicio de sesión con Google no está habilitado en la consola de Firebase.');
      } else {
        setError(`Error al iniciar sesión con Google: ${err.message}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center">
  
      <div className="w-full max-w-md px-4 py-3 flex items-center">
        <button className="text-gray-800 hover:text-gray-500 transition-colors">
          <ChevronLeft size={28} strokeWidth={1.5} />
        </button>
      </div>

      <div className="w-full max-w-sm px-6 flex-1 flex flex-col mt-8">
        <div className="flex justify-center mb-10">
          <h1 
            className="text-5xl tracking-tight" 
            style={{ fontFamily: "'Grand Hotel', 'Brush Script MT', cursive" }}
          >
            Instagram
          </h1>
        </div>
        <form onSubmit={handleEmailLogin} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Phone number, username, or email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-3 text-sm focus:outline-none focus:border-gray-400 placeholder-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-3 text-sm focus:outline-none focus:border-gray-400 placeholder-gray-400"
          />
          
          <div className="flex justify-end pt-1">
            <a href="#" className="text-sm text-blue-500 hover:text-blue-700 font-medium">
              Forgot password?
            </a>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold rounded-md py-3 mt-4 transition-colors"
          >
            Log in
          </button>
        </form>

        <div className="mt-8 flex flex-col items-center">
          <button
            onClick={handleGoogleLogin}
            className="flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-700 transition-colors"
          >
            <img 
              src="https://www.svgrepo.com/show/475656/google-color.svg" 
              alt="Google" 
              className="w-5 h-5" 
            />
            inicia con Google
          </button>
        </div>
      </div>

    </div>
  );
}
