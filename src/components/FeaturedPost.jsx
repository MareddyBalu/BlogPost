import { Link, useNavigate } from 'react-router-dom';
import './FeaturedPost.css';

const FeaturedPost = ({ post }) => {
    const navigate = useNavigate();

    if (!post) return null;

    const handleClick = (e) => {
        if (e.target.closest('a')) return;
        navigate(`/article/${post.id}`);
    };

    return (
        <article
            className="featured-post animate-fade-in delay-100"
            onClick={handleClick}
            style={{ cursor: 'pointer' }}
        >
            <Link to={`/article/${post.id}`} className="featured-image-wrapper" style={{ display: 'block' }}>
                <img src={post.imageUrl} alt={post.title} className="featured-image" />
                <div className="category-badge">{post.category}</div>
            </Link>

            <div className="featured-content">
                <div className="post-meta">
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                    <span className="dot-separator">•</span>
                    <span>{post.readTime}</span>
                </div>

                <h2 className="featured-title">
                    <Link to={`/article/${post.id}`}>{post.title}</Link>
                </h2>

                <p className="featured-excerpt">{post.excerpt}</p>

                <div className="author-info">
                    <img src={post.author.avatar} alt={post.author.name} className="author-avatar" />
                    <div className="author-details">
                        <span className="author-name">{post.author.name}</span>
                        <span className="author-role">Author</span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default FeaturedPost;
