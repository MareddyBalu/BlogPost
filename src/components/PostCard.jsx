import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
    const cardRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const navigate = useNavigate();

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const handleClick = (e) => {
        if (e.target.closest('a')) return;
        navigate(`/article/${post.id}`);
    };

    return (
        <article
            ref={cardRef}
            className="post-card animate-slide-up"
            onMouseMove={handleMouseMove}
            onClick={handleClick}
            style={{
                '--mouse-x': `${mousePosition.x}px`,
                '--mouse-y': `${mousePosition.y}px`,
                cursor: 'pointer'
            }}
        >
            <div className="post-card-glow"></div>
            <Link to={`/article/${post.id}`} className="post-card-image-link">
                <div className="post-card-image-wrapper">
                    <img src={post.imageUrl} alt={post.title} className="post-card-image" />
                    <div className="category-badge-small">{post.category}</div>
                </div>
            </Link>

            <div className="post-card-content">
                <div className="post-meta-small">
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                    <span className="dot-separator">•</span>
                    <span>{post.readTime}</span>
                </div>

                <h3 className="post-card-title">
                    <Link to={`/article/${post.id}`}>{post.title}</Link>
                </h3>

                <p className="post-card-excerpt">{post.excerpt}</p>

                <div className="post-card-footer">
                    <div className="author-info-small">
                        <img src={post.author.avatar} alt={post.author.name} className="author-avatar-small" />
                        <span className="author-name-small">{post.author.name}</span>
                    </div>
                    <Link to={`/article/${post.id}`} className="read-more-link">
                        Read <span className="arrow">→</span>
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default PostCard;
