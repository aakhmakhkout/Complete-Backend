import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-[#151522] h-screen w-full text-white">
      <h1 className="font-bold text-5xl font-serif text-center pt-10">
        Home Page
      </h1>

      <div className="h-200 flex justify-center items-center gap-10">
        <Link
          to="/createpost"
          className="bg-[purple]  w-35 font-bold text-center py-3 rounded-lg shadow-2xl active:scale-95"
        >
          Create Post
        </Link>
        <Link
          to="/feed"
          className="bg-[#077889] py-3 w-35 text-center rounded-lg shadow-2xl active:scale-95 font-bold"
        >
          Feed
        </Link>
      </div>
    </div>
  );
}
