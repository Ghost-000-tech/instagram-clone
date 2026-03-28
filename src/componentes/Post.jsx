import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";
export default function Post({ post }) {
  return (
    <article className="border-b border-gray-200 bg-white pb-3">
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 overflow-hidden rounded-full border border-gray-200">
            <img src={post.userAvatar} alt={post.username} className="w-full h-full object-cover" />
          </div>

          <div>
            <div className="flex items-center space-x-1">
              <span className="font-semibold text-sm text-gray-900">
                {post.username}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative aspect-square w-full bg-gray-100">
        <img src={post.image} alt="Post content" className="w-full h-full object-cover" />

      </div>

      <div className="relative flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <button type="button" aria-label="Me gusta">
            <Heart
              className={`w-6 h-6 ${post.isLiked ? "text-red-500 fill-red-500" : "text-gray-900"
                }`}
            />
          </button>

          <button type="button" aria-label="Comentar">
            <MessageCircle
              className="w-6 h-6 text-gray-900"
              style={{ transform: "scaleX(-1)" }}
            />
          </button>

          <button type="button" aria-label="Compartir">
            <Send className="w-6 h-6 text-gray-900" />
          </button>
        </div>



        <button type="button" aria-label="Guardar">
          <Bookmark className="w-6 h-6 text-gray-900" />
        </button>
      </div>

      <div className="px-4 pb-4">
        <div className="flex items-center mb-1">
          {post.likedByAvatar && (
            <img
              src={post.likedByAvatar}
              alt=""
              className="w-4 h-4 rounded-full mr-2 object-cover border border-gray-200"
            />
          )}

          <span className="text-sm">
            Liked by <span className="font-semibold">{post.likedByUsername}</span>{" "}
            and <span className="font-semibold">{post.likesCount} others</span>
          </span>
        </div>

        <p className="text-sm mt-1">
          <span className="font-semibold mr-1">{post.username}</span>
          {post.caption}
        </p>

      </div>
    </article>
  );
}
