import React from "react";

export default function Createpost() {
  return (
    <div>
      <form>
        <input type="file" name="image" id="image" accept="image/*" />
        <input
          type="text"
          name="caption"
          placeholder="Write any caption"
          required
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
