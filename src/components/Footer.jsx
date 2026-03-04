import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer animate-fade-in delay-300">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3><span className="text-gradient">Antigravity</span> Blog</h3>
                        <p>Exploring the frontiers of design and engineering.</p>
                    </div>
                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Read</h4>
                            <a href="#">Latest</a>
                            <a href="#">Popular</a>
                            <a href="#">Tags</a>
                        </div>
                        <div className="link-group">
                            <h4>Social</h4>
                            <a href="#">Twitter</a>
                            <a href="#">GitHub</a>
                            <a href="#">LinkedIn</a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Antigravity Blog. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
