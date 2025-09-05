import React, { useState } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  liked: boolean;
}

export default function PostDashboard() {
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, title: "Tiêu đề 1", content: "Nội dung 1", liked: true },
    { id: 2, title: "Tiêu đề 2", content: "Nội dung 2", liked: false },
    { id: 3, title: "Tiêu đề 2", content: "Nội dung 2", liked: false },
  ]);

  const [filter, setFilter] = useState<string>("all");

  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, liked: !post.liked } : post
      )
    );
  };

  const filteredPosts = posts.filter((post) =>
    filter === "liked"
      ? post.liked
      : filter === "unliked"
      ? !post.liked
      : true
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-400 to-purple-500 p-8 text-white">
      <div className="flex justify-center gap-8 mb-6">
        <div className="bg-white/20 backdrop-blur-md text-center p-4 rounded-xl border-1 shadow-md w-24 text-white">
          <p className="text-2xl font-bold">{posts.length}</p>
          <p className="text-sm text-white">Bài viết</p>
        </div>
        <div className="bg-white/20 backdrop-blur-md text-center p-4 rounded-xl border-1 shadow-md w-24 text-while">
          <p className="text-2xl font-bold">
            {posts.filter((p) => p.liked).length}
          </p>
          <p className="  text-sm text-white">Lượt thích</p>
        </div> 
      </div>
      <div className="bg-white/20 backdrop-blur-md shadow-md p-4 rounded-xl border-1 w-[300px] mx-auto mb-8">
        <label className="font-bold">Lọc theo:</label>
        <select 
          className="w-[180px] font-semibold ml-2 bg-white text-black p-2.5 rounded-lg mb-4"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Tất cả bài viết</option>
          <option value="liked">Đã thích</option>
          <option value="unliked">Chưa thích</option>
        </select>
        <button className="w-[140px] bg-gradient-to-r from-orange-400 to-red-500 text-white p-3 ml-15 rounded-4xl font-bold">
          Tạo bài viết
        </button>
      </div>
      <div style={{ backgroundColor:"whitesmoke" }} className="p-8 rounded-2xl w-[600px] mx-auto">
        <div className="max-w-xl mx-auto space-y-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-4 rounded-lg shadow-md flex justify-between items-start text-black"
          >
            <div>
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <p className="text-gray-600">{post.content}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => toggleLike(post.id)}
                className="text-xl"
                title="Toggle Like"
              >
                {post.liked ? "❤️" : "🤍"}
              </button>
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white">
                S
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
