import { useState, useMemo } from 'react';
import PostGrid from '../components/PostGrid';
import { blogPosts } from '../data/posts';
import '../App.css';
import './Articles.css';

const Articles = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = useMemo(() => {
        const uniqueCategories = new Set(blogPosts.map(post => post.category));
        return ['All', ...Array.from(uniqueCategories)];
    }, []);

    const filteredPosts = useMemo(() => {
        if (selectedCategory === 'All') return blogPosts;
        return blogPosts.filter(post => post.category === selectedCategory);
    }, [selectedCategory]);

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
