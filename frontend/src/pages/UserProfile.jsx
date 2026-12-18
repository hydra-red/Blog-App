import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FiCheck, FiEdit2 } from "react-icons/fi";
import { useUserContext } from "../context";

const UserProfile = () => {
  // Authorization Check  
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      console.log(user      );
      navigate("/login");
    }
  }, []);

  const [avatar, setAvatar] = useState(
    "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTYm0pHhdBujTSctCh-j3bJP4paCLgTkLbdfuMD_O-JIVEPIW6E",
  );
  const [pendingAvatar, setPendingAvatar] = useState("");
  const [avatarError, setAvatarError] = useState("");
  const fileInputRef = useRef(null);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setAvatarError("Choose an image file to update your profile picture.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPendingAvatar(reader.result);
        setAvatarError("");
      } else {
        setAvatarError("The selected image could not be loaded.");
      }
    };
    reader.onerror = () => {
      setAvatarError("The selected image could not be loaded.");
    };
    reader.readAsDataURL(file);
  };

  const confirmAvatarChange = () => {
    if (!pendingAvatar) return;
    setAvatar(pendingAvatar);
    setPendingAvatar("");
  };

  return (
    <section className=" mx-auto w-full max-w-2xl px-4 py-12 text-center flex justify-center items-center ">
      <div className="mx-auto w-xl p-4 shadow-xl rounded-2xl">
        <Link to="/myposts/1" className="btn btn-base-content">
          My posts
        </Link>

        <div className="mt-3">
          <div className="relative mx-auto h-40 w-40">
            <img
              className="h-40 w-40 rounded-full object-cover"
              src={pendingAvatar || avatar}
              alt="User profile"
            />
            <input
              ref={fileInputRef}
              className="sr-only"
              type="file"
              name="avatar"
              id="avatar"
              onChange={handleAvatarChange}
              accept="image/*"
            />
            <div className="absolute bottom-1 right-1 flex gap-1">
              <button
                type="button"
                className="btn btn-circle btn-sm"
                aria-label="Choose a new profile picture"
                onClick={() => fileInputRef.current?.click()}
              >
                <FiEdit2 aria-hidden="true" />
              </button>
              {pendingAvatar && (
                <button
                  type="button"
                  className="btn btn-circle btn-sm btn-success"
                  aria-label="Confirm profile picture"
                  onClick={confirmAvatarChange}
                >
                  <FiCheck aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          {avatarError && (
            <p className="mt-2 text-sm text-error" role="alert">
              {avatarError}
            </p>
          )}
          <h1 className="text-2xl font-bold my-5">Hello World</h1>
          <p className="bg-error my-5 rounded-xl py-2 font-bold">
            Error Message
          </p>
          <form className="feildset mx-auto flex flex-col justify-center items-center w-3/4 gap-3">
            <input
              type="text"
              className="input outline-0 w-full"
              name="username"
              id="username"
              placeholder="User Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              className="input outline-0 w-full"
              name="email"
              id="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className="input outline-0 w-full"
              name="password"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              type="password"
              className="input outline-0 w-full"
              name="newPassword"
              id="newPassword"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button className="btn btn-primary my-5">Update Details</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;
