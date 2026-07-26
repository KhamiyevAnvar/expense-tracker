import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PATHS } from "../routes/paths";

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState({});

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
        );
        const data = await res.json();
        setPost(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }

    console.log("work");

    fetchPosts();
  }, []);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    console.log("handleSubmit");

    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, body }),
        },
      );

      const data = await res.json();
      console.log("Updated:", data);

      // navigate(`/blog/${id}`);
      navigate(PATHS.POST_DETAIL(id));
      // alert("Post updated successfully (in mock API)!");
    } catch (err) {
      console.error("Update failed", err);
      // alert("Error updating post");
    } finally {
      setSaving(false);
    }
  };

  if (!post) return <h1>Loading...</h1>;

  return (
    <div
      className="flex items-center justify-center"
      style={{ minHeight: "100vh" }}
    >
      <form
        method="POST"
        id="blogForm"
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg space-y-6"
      >
        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Edit post
        </h2>

        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            defaultValue={post.title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 block w-full border border-gray-300 rounded-lg py-2 px-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
            placeholder="Title girin"
            required
          />
        </div>

        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-gray-700"
          >
            Content
          </label>
          <input
            type="text"
            id="content"
            name="content"
            defaultValue={post.body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-2 block w-full border border-gray-300 rounded-lg py-2 px-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
            placeholder="Content girin"
            required
          />
        </div>

        <div>
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 ease-in-out"
          >
            {saving ? (
              <div className="flex justify-center items-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              "Edit"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditExpense;
