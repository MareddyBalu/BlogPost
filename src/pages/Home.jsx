import FeaturedPost from '../components/FeaturedPost';
import PostGrid from '../components/PostGrid';
import { usePosts } from '../data/posts';
import { TailSpin } from 'react-loader-spinner';
import '../App.css';

const Home = () => {
    const { blogPosts, loading } = usePosts();

    if (loading) {
        return (
            <main className="container" style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
                <TailSpin
                    height="50"
                    width="50"
                    color="#4fa94d"
                    ariaLabel="tail-spin-loading"
                    radius="1"
                    wrapperStyle={{}}
                    wrapperClass=""
                    visible={true}
                />
            </main>
        );
    }

    const featuredPost = blogPosts.length > 0 ? blogPosts[0] : null;
    const regularPosts = blogPosts.length > 1 ? blogPosts.slice(1) : [];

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

            {featuredPost && <FeaturedPost post={featuredPost} />}

            {regularPosts.length > 0 && <PostGrid posts={regularPosts} title="Latest Articles" />}
        </main>
    );
};

export default Home;
