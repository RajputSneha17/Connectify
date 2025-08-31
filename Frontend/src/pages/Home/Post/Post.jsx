import React from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";

const posts = [
  {
    id: 1,
    username: "indians",
    profilePic: "https://randomuser.me/api/portraits/men/11.jpg",
    time: "9h",
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
    caption:
      "In Amritsar’s Ajnala, humanity shone brighter than the floodwaters. Villagers risked their lives, forming a human chain...",
    likes: "39,734",
    comments: "288",
  },
  {
    id: 2,
    username: "nature_lover",
    profilePic: "https://randomuser.me/api/portraits/women/45.jpg",
    time: "5h",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    caption: "Nature at its best 🌿",
    likes: "12,340",
    comments: "98",
  },
];

const Post = () => {
  return (
    <div className="pt-10 flex flex-col gap-6 w-full max-w-lg mx-auto">
      {posts.map((post) => (
        <div
          key={post.id}
          className="card bg-white rounded-xl shadow-md border border-gray-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
              <img
                src={post.profilePic}
                alt={post.username}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold">{post.username}</p>
                <p className="text-xs text-gray-500">{post.time}</p>
              </div>
            </div>
            <MoreHorizontal className="w-5 h-5 cursor-pointer" />
          </div>

          {/* Image with fixed height (responsive) */}
          <div className="w-full">
            <img
              src={post.image}
              alt="post"
              className="w-full h-80 sm:h-96 object-cover"
            />
          </div>

          {/* Action Icons */}
          <div className="flex justify-between items-center px-3 py-2">
            <div className="flex gap-4">
              <Heart className="w-6 h-6 cursor-pointer" />
              <MessageCircle className="w-6 h-6 cursor-pointer" />
              <Send className="w-6 h-6 cursor-pointer" />
            </div>
            <Bookmark className="w-6 h-6 cursor-pointer" />
          </div>

          {/* Footer */}
          <div className="px-3 pb-3">
            <p className="font-semibold">{post.likes} likes</p>
            <p>
              <span className="font-semibold">{post.username} </span>
              {post.caption}
            </p>
            <p className="text-gray-500 text-sm">
              View all {post.comments} comments
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Post;
