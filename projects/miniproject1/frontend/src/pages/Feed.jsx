import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Feed() {
  const [posts, setposts] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/feed").then((res) => {
      setposts(res.data.posts);
    });
  }, []);
  console.log(posts);
  return (
    <div className="w-full flex flex-col p-4 min-h-screen text-white bg-[#000000]">
      <h1 className="w-full font-bold text-3xl ">Feed</h1>
      <div className="w-full flex justify-center items-center gap-10 my-4">
        <Link
          to="/"
          className="bg-[#633ea7] w-30 text-center py-2 rounded-lg active:scale-95"
        >
          Home
        </Link>
        <Link
          to="/createpost"
          className="bg-[#800080] w-30 text-center py-2 rounded-xl active:scale-95"
        >
          Create Post
        </Link>
      </div>
      <div className="w-full h-0.5 bg-white/20 mb-2"></div>
      <div className="w-[90%] h-70 flex gap-5 flex-wrap">
        {posts.map((val) => {
          return (
            <div
              key={val._id}
              className="w-100 flex flex-col gap-2 overflow-hidden bg-[#202021] p-3 rounded-xl shadow-md"
            >
              <div className="w-full h-50 bg-black/20 overflow-hidden rounded-lg">
                <img src={val.image} alt="images" className="w-full h-full" />
              </div>
              <h1 className="w-full text-center capitalize font-bold font-serif">
                {val.caption}
              </h1>
            </div>
          );
        })}
      </div>
    </div>
  );
}
