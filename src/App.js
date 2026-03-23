import { useEffect, useState } from 'react';
import './App.css';
import { Routes, Route, Link } from 'react-router';

function HomePage() {
  const problems = [
    'Families may struggle to access affordable childcare.',
    'Children may lose learning opportunities.',
    'ECEs may face stress, low wages, and job instability.',
    'Childcare centres may face closure.',
  ];

  const solutions = [
    'Stable and long-term funding',
    'Fair support for ECEs',
    'Reliable childcare for families',
    'Stronger childcare centres',
  ];

  const affectedGroups = [
    'Children',
    'Families',
    'Early Childhood Educators',
    'Childcare Centres / Operators',
  ];

  return (
    <div className="App">
      <header
        className="hero"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22, 33, 62, 0.55), rgba(22, 33, 62, 0.7)), url('/infographic.jpg')",
        }}
      >
        <div className="overlay">
          <nav className="navbar">
            <h2 className="logo">Childcare Funding Now</h2>
            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#problem">The Problem</a>
              <a href="#solution">The Solution</a>
              <a href="#action">Take Action</a>
              <Link to="/petition">Petition</Link>
            </div>
          </nav>

          <section className="hero-content" id="home">
            <h1>Support Stable Funding for $10-a-Day Childcare</h1>
            <p>
              The $10-a-day childcare program helps children, families, and
              educators. However, unstable funding makes it difficult for
              childcare centres to stay open and provide quality care.
            </p>
            <p>
              This website raises awareness and encourages action for stable,
              long-term childcare funding.
            </p>
            <Link to="/petition" className="hero-button">
              Sign the Petition
            </Link>
          </section>
        </div>
      </header>

      <main>
        <section className="section light-section" id="problem">
          <div className="container">
            <h2>The Problem</h2>
            <p className="section-text">
              Unstable funding makes it difficult for childcare centres to
              provide quality services. Families may struggle to access
              affordable childcare, educators may face job stress, and centres
              may risk closure.
            </p>

            <div className="card-grid">
              {problems.map((item, index) => (
                <div className="info-card" key={index}>
                  <h3>Issue {index + 1}</h3>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section blue-section" id="solution">
          <div className="container">
            <h2>The Solution</h2>
            <p className="section-text">
              Stable and long-term funding can improve childcare services,
              support early childhood educators, and help families access
              affordable care.
            </p>

            <div className="card-grid">
              {solutions.map((item, index) => (
                <div className="info-card white-card" key={index}>
                  <h3>Solution {index + 1}</h3>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section light-section">
          <div className="container">
            <h2>Who Is Affected</h2>
            <div className="pill-grid">
              {affectedGroups.map((group, index) => (
                <div className="pill" key={index}>
                  {group}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section infographic-section">
          <div className="container">
            <h2>Our Infographic</h2>
            <p className="section-text">
              This infographic highlights why stable childcare funding matters
              for children, families, educators, and childcare centres.
            </p>

            <div className="image-wrapper">
              <img
                src={process.env.PUBLIC_URL + '/infographic.jpg'}
                alt="Support Stable Funding for $10-a-Day Childcare infographic"
                className="infographic-image"
              />
            </div>
          </div>
        </section>

        <section className="section action-section" id="action">
          <div className="container">
            <h2>Take Action</h2>
            <p className="callout">Tell the Government:</p>
            <h3 className="big-action">
              Provide stable and long-term funding for the $10-a-day childcare
              program.
            </h3>

            <div className="action-buttons">
              <Link to="/petition" className="action-btn">
                Sign our petition
              </Link>

              <button className="action-btn" type="button">
                Share this campaign
              </button>

              <button className="action-btn" type="button">
                Support childcare advocacy
              </button>
            </div>
          </div>
        </section>

        <section className="section light-section">
          <div className="container">
            <h2>About This Campaign</h2>
            <p className="section-text">
              This campaign was created to raise awareness about the importance
              of stable childcare funding.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>#FundChildcareNow</p>
        <p>Support Childcare Funding</p>
      </footer>
    </div>
  );
}

function PetitionPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  });

  const [signatures, setSignatures] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const ADMIN_PASSWORD = 'ChildcareAdmin2026';

  useEffect(() => {
    const savedSignatures = localStorage.getItem('petitionSignatures');
    if (savedSignatures) {
      setSignatures(JSON.parse(savedSignatures));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newSignature = {
      id: Date.now(),
      fullName: formData.fullName,
      email: formData.email,
      message: formData.message,
    };

    const updatedSignatures = [...signatures, newSignature];
    setSignatures(updatedSignatures);
    localStorage.setItem('petitionSignatures', JSON.stringify(updatedSignatures));

    setFormData({
      fullName: '',
      email: '',
      message: '',
    });

    setSubmitted(true);
  };

  const handleResetCount = () => {
    const enteredPassword = prompt('Enter admin password');

    if (enteredPassword === ADMIN_PASSWORD) {
      localStorage.setItem('petitionSignatures', JSON.stringify([]));
      setSignatures([]);
      setSubmitted(false);
      alert('Signature count has been reset.');
    } else if (enteredPassword !== null) {
      alert('Incorrect password.');
    }
  };

  const totalSignatures = signatures.length;

  return (
    <div className="petition-page">
      <div className="petition-page-box">
        <h1>Sign Our Petition</h1>
        <p>
          Add your voice to support stable and long-term funding for the
          $10-a-day childcare program.
        </p>

        <div className="petition-count-box">
          <h3>Total Signatures</h3>
          <p>{totalSignatures}</p>
        </div>

        {submitted && (
          <p className="success-message">
            Thank you for supporting the petition.
          </p>
        )}

        <form className="petition-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Why do you support stable childcare funding?"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="submit-btn">
            Submit Petition
          </button>
        </form>

        <button
          type="button"
          className="admin-reset-btn"
          onClick={handleResetCount}
        >
          Reset Signature Count
        </button>

        <Link to="/" className="back-home-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/petition" element={<PetitionPage />} />
    </Routes>
  );
}

export default App;