import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  // navigate
  const navigate = useNavigate();

  // handles form from reloading
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = await new FormData(e.target);
    axios
      .post("http://localhost:3000/create-post", formData)
      .then((res) => {
          console.log(res);
        navigate("/feed");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div>
      <section className="create-post-section">
        <h1>Create Post </h1>
        <form onSubmit={handleSubmit}>
          <input type="file" name="image" accept="image/*" />
          <input type="text" name="caption" placeholder="Enter the caption" />
          <button type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
};

export default CreatePost;
