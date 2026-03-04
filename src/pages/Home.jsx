import FeaturedPost from '../components/FeaturedPost';
import PostGrid from '../components/PostGrid';
import { blogPosts } from '../data/posts';
import '../App.css';

const Home = () => {
    const featuredPost = blogPosts.find(post => post.featured);
    const regularPosts = blogPosts.filter(post => !post.featured);

    return (
        <main className="container">
            <header className="page-header animate-slide-up">
                <h1 className="page-title">
                    <span className="text-gradient">Insights</span> & Ideas
                </h1>
                <p className="page-subtitle">
                    Discover the latest thinking on software engineering, design patterns, and artificial intelligence.
                </p>
            </header>

            <FeaturedPost post={featuredPost} />

            <PostGrid posts={regularPosts} title="Latest Articles" />
        </main>
    );
};

export default Home;
