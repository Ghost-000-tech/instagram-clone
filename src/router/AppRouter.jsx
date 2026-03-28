import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/sdkfirebase";

import Menu from "../componentes/Menu";
import TopNav from "../componentes/TopNav";
import Home from "../Page/Home";
import Search from "../Page/Search";
import Perfil from "../Page/Perfil";
import Login from "../Page/Login";
import Likes from "../Page/Likes";

export default function AppRouter() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-purple-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex justify-center">
        <div className="w-full max-w-md bg-white min-h-screen flex flex-col border-x border-gray-200 relative">
          <TopNav />
          <main className="flex-1 overflow-y-auto pb-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/likes" element={<Likes />} />
              <Route path="/profile" element={<Perfil />} />
            </Routes>
          </main>
          <Menu />
        </div>
      </div>
    </BrowserRouter>
  );
}
