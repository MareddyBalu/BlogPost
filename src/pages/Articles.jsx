import { useState, useMemo } from 'react';
import PostGrid from '../components/PostGrid';
import { usePosts } from '../data/posts';
import { TailSpin } from 'react-loader-spinner';
import '../App.css';
import './Articles.css';

const Articles = () => {
    const { blogPosts, loading } = usePosts();
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = useMemo(() => {
        if (!blogPosts) return ['All'];
        const uniqueCategories = new Set(blogPosts.map(post => post.category));
        return ['All', ...Array.from(uniqueCategories)];
    }, [blogPosts]);

    const filteredPosts = useMemo(() => {
        if (!blogPosts) return [];
        if (selectedCategory === 'All') return blogPosts;
        return blogPosts.filter(post => post.category === selectedCategory);
    }, [blogPosts, selectedCategory]);

    if (loading) {
        return (
            <main className="container articles-page" style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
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

    return (
        <main className="container articles-page">
            <header className="page-header animate-slide-up">
                <h1 className="page-title">
                    <span className="text-gradient">{selectedCategory === 'All' ? 'All Articles' : selectedCategory}</span>
                </h1>
                <p className="page-subtitle">
                    Browse our collection of insights on software engineering, design patterns, and artificial intelligence.
                </p>
            </header>

            <div className="category-filter animate-slide-up delay-100">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <PostGrid posts={filteredPosts} />
        </main>
    );
};

export default Articles;
