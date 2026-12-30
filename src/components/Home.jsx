import './Home.css';

function Home() {
    return (
        <section className="home" id="home">
            <div className="home-content">

                <p className="home-text">
                    WELCOME TO MY PORTFOLIO
                </p>

                <h1>Hi, I'm Stevin</h1>

                <h2>Python Developer</h2>

                <p className="home-description">
                    I am a fresher Python developer with a passion
                    for creating useful and efficient applications.
                    I work with Python, Django, JavaScript and React.
                </p>

                <a href="#contact" className="btn">
                    Contact Me
                </a>

                <a href="#projects" className="btn">
                    View My Work
                </a>

            </div>
        </section>
    );
}

export default Home;