import '../App.css';
import './About.css';

const About = () => {
    return (
        <main className="container">
            <header className="page-header animate-slide-up">
                <h1 className="page-title">
                    About <span className="text-gradient">Antigravity</span>
                </h1>
                <p className="page-subtitle">
                    We are dedicated to exploring the boundaries of modern software engineering.
                </p>
            </header>

            <section className="about-content animate-slide-up delay-100">
                <div className="glass-panel about-card">
                    <h2>Our Mission</h2>
                    <p>
                        At Antigravity, we believe in building software that feels light, fast, and frictionless.
                        Our mission is to share knowledge about advanced web technologies, artificial intelligence integration,
                        and crafting premium user experiences without the burden of heavy dependencies.
                    </p>

                    <h2>The Team</h2>
                    <p>
                        We are a group of passionate software engineers, designers, and writers who love
                        to dig deep into the fundamentals of the web, whether it's Vanilla CSS or the latest frontend frameworks.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default About;
