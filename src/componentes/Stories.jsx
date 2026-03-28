
export default function Stories({ items }) {
  return (
    <section className="border-b border-gray-200 bg-white py-3 pl-4">
      <div className="flex gap-4 overflow-x-auto pb-1 pr-4 no-scrollbar">
        {items.map((story) => (
          <div key={story.id} className="flex flex-col items-center flex-shrink-0 cursor-pointer relative">
            <div>
              <img
                src={story.avatar}
                alt={story.username}
                className="w-16 h-16 rounded-full object-cover"
              />
            </div>
            <span className="text-xs mt-1 text-gray-800 font-medium w-16 truncate text-center">
              {story.username}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
