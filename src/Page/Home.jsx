import { useState, useEffect } from "react";
import Stories from "../componentes/Stories";
import Post from "../componentes/Post";
import { posts as initialPosts, stories } from "../data/mockData";

export default function Home() {
  const [feedPosts, setFeedPosts] = useState(initialPosts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMorePosts = async () => {
      try {
        const response = await fetch("https://picsum.photos/v2/list?page=1&limit=10");
        const data = await response.json();
        
        const newPosts = data.map((item, index) => ({
          id: `api-${item.id}`,
          username: item.author.toLowerCase().replace(/\s+/g, '_'),
          userAvatar: `https://i.pravatar.cc/150?u=${item.id}`,
          isVerified: index % 2 === 0,
          location: "Explorando el mundo",
          image: item.download_url,
          imageCount: 1,
          isLiked: false,
          likedByAvatar: `https://i.pravatar.cc/150?u=${index + 100}`,
          likedByUsername: "un_seguidor",
          likesCount: Math.floor(Math.random() * 50000).toLocaleString(),
          caption: " ¡Qué lugar tan increíble! ",
        }));
        
        setFeedPosts([...initialPosts, ...newPosts]);
      } catch (error) {
        console.error("Error al cargar posts de la API:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMorePosts();
  }, []);

  return (
    <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] bg-gray-50 min-h-screen">
      <Stories items={stories} />
      <section className="bg-gray-50">
        {feedPosts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
        {loading && (
          <div className="flex justify-center p-6">
            <div className="w-8 h-8 border-4 border-gray-300 border-t-purple-500 rounded-full animate-spin"></div>
          </div>
        )}
      </section>
    </div>
  );
}
