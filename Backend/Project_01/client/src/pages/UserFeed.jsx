import { useEffect, useState } from "react";
import axios from "axios";

const UserFeed = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/posts")
      .then((res) => {
        setPosts(res.data.posts);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="feed-page">
      <section className="feed-section">
        {posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default UserFeed;
