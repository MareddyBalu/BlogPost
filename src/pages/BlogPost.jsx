import { useParams, Navigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { usePosts } from "../data/posts";
import { TailSpin } from "react-loader-spinner";
import "../App.css";
import "./BlogPost.css";

const BlogPost = () => {
  const { id } = useParams();
  const { blogPosts, loading } = usePosts();
  const [scrollProgress, setScrollProgress] = useState(0);

  const post = blogPosts ? blogPosts.find((p) => p.id === id) : null;

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (windowHeight === 0) return;
      const scroll = totalScroll / windowHeight;
      setScrollProgress(scroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return (
      <main
        className="container blog-post-page"
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "100px 0",
        }}
      >
        <TailSpin
          height="50"
          width="50"
          color="#140caa"
          ariaLabel="tail-spin-loading"
          radius="1"
          wrapperStyle={{}}
          wrapperClass=""
          visible={true}
        />
      </main>
    );
  }

  if (!post) {
    return <Navigate to="/articles" replace />;
  }

  return (
    <>
      <div
        className="reading-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <main className="container blog-post-page">
        <article className="blog-post animate-fade-in">
          <header className="blog-post-header">
            <Link to="/articles" className="back-link">
              <span className="arrow">←</span> Back to Articles
            </Link>
            <div className="post-meta-large">
              <div className="category-badge">{post.category}</div>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span className="dot-separator">•</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="blog-post-title text-gradient">{post.title}</h1>

            <div className="author-info-large">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="author-avatar-large"
              />
              <div className="author-details-large">
                <span className="author-name-large">{post.author.name}</span>
                <span className="author-role-large">Author</span>
              </div>
            </div>
          </header>

          <div className="blog-post-image-wrapper delay-100 animate-slide-up">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="blog-post-image"
            />
          </div>

          <div className="blog-post-content delay-200 animate-slide-up">
            <p className="lead">{post.excerpt}</p>
            <div className="content-body">
              {/* Using mock content body as full content isn't provided in the mock data */}
              <p>{post.content}</p>
              <h2>Understanding the Fundamentals</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <blockquote>
                "Technology is best when it brings people together."
              </blockquote>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>
            </div>
          </div>
        </article>
      </main>
    </>
  );
};

export default BlogPost;
