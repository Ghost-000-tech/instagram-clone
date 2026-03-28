import { useState, useEffect } from "react";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  const [explorePosts, setExplorePosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExploreImages = async () => {
      try {
        const response = await fetch("https://picsum.photos/v2/list?page=3&limit=30");
        const data = await response.json();
        setExplorePosts(data);
      } catch (error) {
        console.error("Error al cargar imágenes de explorar:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExploreImages();
  }, []);

  return (
    <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] min-h-screen bg-white">
      <div className="px-4 py-3 sticky top-0 z-10 bg-white border-b border-gray-100">
        <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-3 py-2 border border-gray-200">
          <SearchIcon className="h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar"
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500 text-black"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-6 mt-10">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-0.5">
          {explorePosts.map((post) => (
            <div key={post.id} className="relative aspect-square cursor-pointer group bg-gray-200">
              <img
                src={post.download_url}
                alt={post.author}
                className="w-full h-full object-cover transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
