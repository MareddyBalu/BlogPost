import { useState, useEffect } from 'react';

export const usePosts = () => {
    const [blogPosts, setBlogPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://dev.to/api/articles?tag=programming&per_page=9')
            .then(res => res.json())
            .then(data => {
                const formatted = data.map((article, index) => ({
                    id: String(article.id),
                    title: article.title,
                    excerpt: article.description || "No excerpt available",
                    content: article.body_html || "Content loading...",
                    author: {
                        name: article.user.name,
                        avatar: article.user.profile_image
                    },
                    date: article.published_timestamp || article.created_at,
                    readTime: `${article.reading_time_minutes} min read`,
                    category: article.tag_list && article.tag_list.length > 0 ? article.tag_list[0] : "Tech",
                    imageUrl: article.cover_image || article.social_image || "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
                    featured: index === 0
                }));
                setBlogPosts(formatted);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch posts:", err);
                setLoading(false);
            });
    }, []);

    return { blogPosts, loading };
};
