import '../App.css';
import './Newsletter.css';

const Newsletter = () => {
    return (
        <main className="container flex-center">
            <div className="newsletter-wrapper animate-slide-up">
                <h1 className="page-title text-gradient">Subscribe</h1>
                <p className="page-subtitle">
                    Join our community of engineers and designers. Get the latest insights delivered straight to your inbox every week.
                </p>

                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="newsletter-input"
                            required
                        />
                        <button type="submit" className="newsletter-submit">
                            Subscribe Free
                        </button>
                    </div>
                    <p className="privacy-note">No spam. Unsubscribe anytime.</p>
                </form>
            </div>
        </main>
    );
};

export default Newsletter;
