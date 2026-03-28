import {  MapPin, Settings, } from "lucide-react";
import {  profile } from "../data/mockData";

export default function Perfil() {
  return (
    <div className="space-y-5 px-4 py-5 pb-[calc(5rem+env(safe-area-inset-bottom))]">
      <section className=" bg-white ">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-20 w-20  object-cover "
            />
            <div>
              <h1 className="text-xl font-semibold text-neutral-900">{profile.name}</h1>
              <p className="text-sm text-neutral-500">{profile.username}</p>
              <div className="mt-2 flex items-center gap-1 text-xs text-neutral-500">
                <MapPin className="h-4 w-4" />
                <span>Bogota, Colombia</span>
              </div>
            </div>
          </div>

          <button type="button" className="rounded-full bg-neutral-100 p-2 text-neutral-700">
            <Settings className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-6 text-neutral-700">{profile.bio}</p>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl px-3 py-3">
            <p className="text-lg font-semibold text-neutral-900">{profile.posts}</p>
            <p className="text-xs text-neutral-500">Posts</p>
          </div>
          <div className="rounded-2xl  px-3 py-3">
            <p className="text-lg font-semibold text-neutral-900">{profile.followers}</p>
            <p className="text-xs text-neutral-500">Seguidores</p>
          </div>
          <div className="rounded-2xl  px-3 py-3">
            <p className="text-lg font-semibold text-neutral-900">{profile.following}</p>
            <p className="text-xs text-neutral-500">Siguiendo</p>
          </div>
        </div>
        
      </section>
    </div>
  );
}
