import PostCard from './PostCard';
import './PostGrid.css';

const PostGrid = ({ posts, title }) => {
    if (!posts || posts.length === 0) return null;

    return (
        <section className="post-grid-section">
            {title && <h2 className="section-title animate-fade-in delay-200">{title}</h2>}
            <div className="post-grid">
                {posts.map((post, index) => (
                    <div key={post.id} style={{ animationDelay: `${(index + 3) * 100}ms` }} className="animate-slide-up">
                        <PostCard post={post} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PostGrid;
