import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { useUserContext } from "../context";
import { FiCheck, FiEdit2 } from "react-icons/fi";
import { VscAddSmall } from "react-icons/vsc";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

const CreatePost = () => {
  // Authorization Check
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      console.log(user);
      navigate("/login");
    }
  }, []);

  const [thumbnail, setThumbnail] = useState("");
  const [previewThumbnail, setPreviewThumbnail] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const imageInputRef = useRef(null);

  const POST_CATEGORIES = [
    "Agriculture",
    "Business",
    "Education",
    "Entertainment",
    "Art",
    "Investment",
    "Uncategorized",
    "Weather",
  ];

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image", "blockquote", "code-block"],
      ["clean"], // Removes formatting
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "align",
    "link",
    "image",
    "blockquote",
    "code-block",
  ];

  function handleImage(event) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Choose an Image file for the Thumbnail");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result == "string") {
        setPreviewThumbnail(reader.result);
        setErrorMessage("");
      } else {
        setErrorMessage("The file cannot be loaded");
      }
    };
    reader.onerror = () => {
      setErrorMessage("Image cannot be loader");
    };
    reader.readAsDataURL(file);
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="rounded-2xl bg-base-100 p-5 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold">Create Post</h1>
        {errorMessage && (
          <p className="my-4 rounded-lg bg-error/15 px-4 py-3 text-sm font-semibold text-error">
            {errorMessage}
          </p>
        )}
        <form className="mt-6 space-y-5">
          <div className="relative h-56 w-full overflow-hidden rounded-xl border border-base-300 bg-base-200 sm:h-72">
            <input
              ref={imageInputRef}
              type="file"
              name="thumbnail"
              id="thumbnail"
              className="sr-only"
              accept="image/*"
              onChange={handleImage}
            />
            {thumbnail || previewThumbnail ? (
              <div className="relative h-full w-full">
                <img
                  src={previewThumbnail || thumbnail}
                  alt="Post thumbnail preview"
                  className="h-full w-full object-cover"
                />

                {previewThumbnail && (
                  <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-black/60 p-4">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => imageInputRef.current?.click()}
                      aria-label="Change thumbnail"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      type="button"
                      className="btn btn-success btn-sm"
                      onClick={() => {
                        setThumbnail(previewThumbnail);
                        setPreviewThumbnail("");
                      }}
                      aria-label="Use thumbnail"
                    >
                      <FiCheck />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="flex h-full w-full flex-col items-center justify-center gap-2 text-base-content/60 transition-colors hover:bg-base-300/40 hover:text-primary"
                onClick={() => imageInputRef.current?.click()}
              >
                <VscAddSmall className="size-10" />
                <span className="text-sm font-medium">Add a thumbnail</span>
              </button>
            )}
          </div>

          <label className="form-control w-full">
            <span className="label-text mb-2 font-semibold">Title</span>
            <input
              type="text"
              name="title"
              className="input input-bordered w-full outline-0  "
              placeholder="Post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-2 font-semibold">Category</span>
            <select
              name="category"
              className="select select-bordered w-full outline-0"
              defaultValue=""
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="" disabled>
                Select a category
              </option>
              {POST_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-2 font-semibold">Content</span>
            <ReactQuill
              modules={modules}
              formats={formats}
              value={content}
              onChange={setContent}
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary w-full sm:w-auto my-3"
          >
            Publish post
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreatePost;
