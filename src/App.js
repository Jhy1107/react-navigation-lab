import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  const location = useLocation();

  // Scroll to hash when location changes (so /#section2 will scroll automatically)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="text-center">
      <h2 className="mb-3">Welcome to the Home Page</h2>
      <p className="lead">A demo of React Router, external links, file downloads and anchors.</p>

      <p>
        <a className="btn btn-primary me-2" href="https://react.dev" target="_blank" rel="noreferrer">
          React Docs
        </a>

        <a className="btn btn-success me-2" href="files/community map guide.pdf" target="_blank" rel="noreferrer">
          Download Guide (PDF)
        </a>

        <a className="btn btn-outline-success me-2" href="files/COMMUNITY MAPPING.docx" target="_blank" rel="noreferrer">
          Download Manual (DOCX)
        </a>

        <Link className="btn btn-info me-2" to="/#section1">Jump to Section 1</Link>
        <Link className="btn btn-info" to="/#section2">Jump to Section 2</Link>
      </p>

      <div style={{ height: '220px' }} />

      <div id="section1" className="alert alert-secondary mt-5">
        <h3>Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>

      <div style={{ height: '220px' }} />

      <div id="section2" className="alert alert-warning mt-5">
        <h3>Section 2</h3>
        <p>Another important point. Styled with Bootstrap .alert-warning</p>
      </div>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About Page</h2>
      <p>This is the About page content. </p>
      <p>ACT - 2A | CHRISTIAN JHYRUS DALISAY | LABORATORY ACTIVITY</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h2>Contact Page</h2>
      <p>Contact details: dalisaychristianjhyrus_act@plmun.edu.ph | 0912-345-6789</p>
    </div>
  );
}

function Services() {
  return (
    <div>
      <h2>Services</h2>
      <p>List your services here. Example: Computer Repair, Maintenance, Software Installation.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu"
                  aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
