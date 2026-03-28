import React from "react"
const notificaciones = [
  {
    id: 1, 
    tipo: "like", 
    usuario: "maria.lopez",
    avatar: "https://i.pravatar.cc/150?u=maria",
    mensaje: "le gusta tu foto.",
    tiempo: "2 h", 
    fotoMia: "https://i.pravatar.cc/150?u=mipost1"   },
  {
    id: 2,
    tipo: "follow",
    usuario: "carlos_dev",
    avatar: "https://i.pravatar.cc/150?u=carlos",
    mensaje: "empezó a seguirte.",
    tiempo: "4 h",
    siguiendo: false
  },
  {
    id: 3,
    tipo: "comment",
    usuario: "laura_v",
    avatar: "https://i.pravatar.cc/150?u=laura",
    mensaje: 'comentó: "¡Increíble lugar! 😍"',
    tiempo: "1 d",
    fotoMia: "https://i.pravatar.cc/150?u=mipost2"
  },
  {
    id: 4,
    tipo: "like",
    usuario: "juan_perez99",
    avatar: "https://i.pravatar.cc/150?u=juan",
    mensaje: "le gusta tu foto.",
    tiempo: "2 d",
    fotoMia: "https://i.pravatar.cc/150?u=mipost3"
  },
  {
    id: 5,
    tipo: "follow",
    usuario: "ana.designer",
    avatar: "https://i.pravatar.cc/150?u=ana",
    mensaje: "empezó a seguirte.",
    tiempo: "3 d",
    siguiendo: true 
  }
];

export default function Likes() {
  return (
    
    <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] min-h-screen bg-white">
      <div className="px-4 py-3 sticky top-0 z-10 bg-white border-b border-gray-100 flex items-center">
        <h1 className="text-xl font-bold text-gray-900">Notificaciones</h1>
      </div>
      <div className="flex flex-col">
        {notificaciones.map((notif) => {
          return (
            <div key={notif.id} className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="w-11 h-11 shrink-0 rounded-full overflow-hidden border border-gray-200">
                <img src={notif.avatar} alt={notif.usuario} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 text-sm text-gray-800 leading-tight">
                <span className="font-semibold">{notif.usuario}</span>{" "}
                <span>{notif.mensaje}</span>{" "}
                <span className="text-gray-400">{notif.tiempo}</span>
              </div>

              {notif.tipo === "follow" ? (
                <button
                  className={`text-sm font-semibold px-4 py-1.5 rounded-lg ml-2 transition-colors ${
                    notif.siguiendo
                      ? "bg-gray-200 text-black border border-gray-300"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  {notif.siguiendo ? "Siguiendo" : "Seguir"}
                </button>
              ) : (
                <div className="w-11 h-11 shrink-0 ml-2">
                  <img src={notif.fotoMia} alt="Tu post" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          );
        })}

        <div className="py-6 flex justify-center text-sm text-gray-400 border-t border-gray-100 mt-2">
          Sugerencias para ti
        </div>
      </div>
      
    </div>
  );
}
