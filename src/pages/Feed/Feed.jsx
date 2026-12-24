
import { useEffect, useState } from "react";
import "./Feed.css";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { saveNotification } from "../../utils/notifications";

const samplePosts = [
  {
    id: 1,
    name: "Abebe Kebede",
    username: "@abebe",
    time: "2 hours ago",
    content:
      "Welcome to FriendsHub! A place to connect, share ideas, and grow together.",
    likes: 3,
    liked: false,
    comments: [],
  },
  {
    id: 2,
    name: "Sara Mohammed",
    username: "@sara",
    time: "5 hours ago",
    content:
      "Learning something new every day is one of the best investments we can make in ourselves.",
    likes: 5,
    liked: false,
    comments: [],
  },
];

function Feed() {
  const [posts, setPosts] = useState(() => {
    try {
      const savedPosts = localStorage.getItem("friendshub-posts");

      if (savedPosts) {
        const parsedPosts = JSON.parse(savedPosts);

        if (Array.isArray(parsedPosts)) {
          return parsedPosts.map((post) => ({
            ...post,
            likes: post.likes ?? 0,
            liked: post.liked ?? false,
            comments: Array.isArray(post.comments) ? post.comments : [],
          }));
        }
      }

      return samplePosts;
    } catch {
      return samplePosts;
    }
  });

  const [postContent, setPostContent] = useState("");
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    localStorage.setItem("friendshub-posts", JSON.stringify(posts));
  }, [posts]);

  // PUBLISH POST
  const handlePublish = (event) => {
    event.preventDefault();

    const content = postContent.trim();

    if (!content) return;

    const newPost = {
      id: Date.now(),
      name: "Your Name",
      username: "@you",
      time: "Just now",
      content,
      likes: 0,
      liked: false,
      comments: [],
    };

    setPosts((previousPosts) => [newPost, ...previousPosts]);
    setPostContent("");
  };

  // LIKE / UNLIKE POST
  const handleLike = (postId) => {
    const targetPost = posts.find((post) => post.id === postId);

    if (!targetPost) return;

    if (!targetPost.liked) {
      saveNotification({
        type: "like",
        message: `You liked ${targetPost.name}'s post.`,
      });
    }

    setPosts((previousPosts) =>
      previousPosts.map((post) => {
        if (post.id !== postId) return post;

        const isLiked = post.liked;

        return {
          ...post,
          liked: !isLiked,
          likes: Math.max(0, post.likes + (isLiked ? -1 : 1)),
        };
      })
    );
  };

  // UPDATE COMMENT INPUT
  const handleCommentChange = (postId, value) => {
    setCommentInputs((previous) => ({
      ...previous,
      [postId]: value,
    }));
  };

  // ADD COMMENT
  const handleAddComment = (event, postId) => {
    event.preventDefault();

    const content = (commentInputs[postId] || "").trim();

    if (!content) return;

    const newComment = {
      id: Date.now(),
      name: "Your Name",
      content,
    };

    const targetPost = posts.find((post) => post.id === postId);

    if (targetPost) {
      saveNotification({
        type: "comment",
        message: `You commented on ${targetPost.name}'s post.`,
      });
    }

    setPosts((previousPosts) =>
      previousPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, newComment],
            }
          : post
      )
    );

    setCommentInputs((previous) => ({
      ...previous,
      [postId]: "",
    }));
  };

  return (
    <>
      <Header />

      <main className="feed-page">
        <div className="feed-container">
          <div className="feed-heading">
            <h1>News Feed</h1>
            <p>Discover what's happening in your community.</p>
          </div>

          {/* CREATE POST */}
          <form className="create-post" onSubmit={handlePublish}>
            <h2>Create a Post</h2>

            <textarea
              value={postContent}
              onChange={(event) => setPostContent(event.target.value)}
              placeholder="What's on your mind?"
              rows="4"
              maxLength="1000"
            />

            <div className="create-post-footer">
              <span>{postContent.length}/1000</span>

              <button type="submit" disabled={!postContent.trim()}>
                Publish
              </button>
            </div>
          </form>

          {/* FEED POSTS */}
          <section className="feed-posts">
            {posts.map((post) => (
              <article className="feed-post" key={post.id}>
                <div className="post-header">
                  <div className="post-avatar">
                    {post.name
                      .split(" ")
                      .map((word) => word[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div className="post-user">
                    <h3>{post.name}</h3>
                    <span>
                      {post.username} · {post.time}
                    </span>
                  </div>
                </div>

                <p className="post-content">{post.content}</p>

                {/* LIKE BUTTON */}
                <div className="post-actions">
                  <button
                    type="button"
                    className={`like-button ${post.liked ? "liked" : ""}`}
                    onClick={() => handleLike(post.id)}
                  >
                    {post.liked ? "♥ Liked" : "♡ Like"}
                  </button>

                  <span className="like-count">
                    {post.likes} {post.likes === 1 ? "Like" : "Likes"}
                  </span>

                  <span className="comment-count">
                    {post.comments.length} Comments
                  </span>
                </div>

                {/* COMMENTS */}
                <div className="post-comments">
                  {post.comments.map((comment) => (
                    <div className="comment-item" key={comment.id}>
                      <strong>{comment.name}</strong>
                      <p>{comment.content}</p>
                    </div>
                  ))}

                  <form
                    className="comment-form"
                    onSubmit={(event) => handleAddComment(event, post.id)}
                  >
                    <input
                      type="text"
                      value={commentInputs[post.id] || ""}
                      onChange={(event) =>
                        handleCommentChange(post.id, event.target.value)
                      }
                      placeholder="Write a comment..."
                      maxLength="300"
                    />

                    <button
                      type="submit"
                      disabled={!(commentInputs[post.id] || "").trim()}
                    >
                      Comment
                    </button>
                  </form>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Feed;
