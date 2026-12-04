import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Createpost() {
  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    axios
      .post("http://localhost:3000/createpost", formData)
      .then((res) => {
        alert("Post created Successfully");
        e.target.reset();
      })
      .catch((err) => {
        console.log(err);
        alert("Error creating post");
      });
  };
  return (
    <div className="bg-[#151522] h-screen w-full text-white flex justify-center items-center flex-col gap-10">
      <h1 className="text-4xl font-bold font-mono">Create Post</h1>
      <form
        onSubmit={submitHandler}
        className="h-100 w-150 border border-white/50 flex justify-center items-center flex-col bg-black/30 gap-8 p-4 rounded-xl"
      >
        <input
          type="file"
          name="image"
          id="image"
          accept="image/*"
          className="text-lg border-2 p-2 rounded-lg w-full"
        />
        <input
          type="text"
          name="caption"
          placeholder="Write any caption"
          required
          className="text-lg border-2 p-2 rounded-lg w-full"
        />
        <button
          type="submit"
          className="text-xl bg-[purple] border-2 border-white/30 p-2 rounded-lg w-50 active:scale-95 cursor-pointer"
        >
          Post
        </button>
      </form>

      <div className="w-full flex justify-center items-center gap-10">
        <Link
          to="/"
          className="bg-[#633ea7] w-30 text-center py-2 rounded-lg active:scale-95"
        >
          Home
        </Link>
        <Link
          to="/feed"
          className="bg-[#077889] w-30 text-center py-2 rounded-xl active:scale-95"
        >
          Feed
        </Link>
      </div>
    </div>
  );
}
