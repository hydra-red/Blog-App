import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useUserContext } from "../context";

const DeletePost = () => {
  // Authorization Check
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      console.log(user);
      navigate("/login");
    }
  }, []);
  return <div>DeletePost</div>;
};

export default DeletePost;
