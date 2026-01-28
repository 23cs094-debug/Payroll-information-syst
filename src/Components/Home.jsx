import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section with Background */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Payroll Information System</h1>
          <p className="hero-subtitle">
            Manage employee payroll, calculate salaries, and handle leave deductions efficiently.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Accurate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Available</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Easy</span>
              <span className="stat-label">To Use</span>
            </div>
          </div>
        </div>
        
        {/* Enhanced Image Section */}
        <div className="hero-image-section">
          <div className="image-container">
            <img
              src="https://www.ramco.com/hubfs/Blog/payroll-management-system.png"
              alt="Payroll System Dashboard"
              className="hero-image"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop';
              }}
            />
            <div className="image-overlay">
              <span className="overlay-badge">Live Dashboard</span>
              <h4 className="overlay-title">Real-time Payroll Analytics</h4>
            </div>
          </div>
          <div className="image-caption">
            <p>Interactive dashboard showing salary distribution and employee analytics</p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="features-section">
        <h2 className="section-title">Why Choose Our System?</h2>
        <p className="section-subtitle">Everything you need for efficient payroll management</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon"></span>
            </div>
            <h3>Employee Management</h3>
            <p>Add, edit, and delete employee records with detailed profiles and history tracking.</p>
            <ul className="feature-list">
              <li>✓ Complete employee profiles</li>
              <li>✓ Role-based access</li>
              <li>✓ Attendance tracking</li>
            </ul>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon"></span>
            </div>
            <h3>Salary Calculation</h3>
            <p>Automatically calculate net salary with leave deductions, bonuses, and tax calculations.</p>
            <ul className="feature-list">
              <li>✓ Automatic deductions</li>
              <li>✓ Bonus management</li>
              <li>✓ Tax computation</li>
            </ul>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon"></span>
            </div>
            <h3>Real-time Updates</h3>
            <p>Get instant updates and notifications for all payroll activities and changes.</p>
            <ul className="feature-list">
              <li>✓ Live calculations</li>
              <li>✓ Instant reports</li>
              <li>✓ Email notifications</li>
            </ul>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon"></span>
            </div>
            <h3>Reports & Analytics</h3>
            <p>Generate comprehensive reports and gain insights with visual analytics dashboard.</p>
            <ul className="feature-list">
              <li>✓ PDF/Excel exports</li>
              <li>✓ Charts & graphs</li>
              <li>✓ Custom reports</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Additional Image Showcase */}
      <div className="image-showcase">
        <div className="showcase-content">
          <h2>Visual Payroll Management</h2>
          <p>
            Our system provides a visual interface to manage all aspects of payroll processing.
            From employee data management to salary calculation and report generation.
          </p>
          <div className="showcase-features">
            <div className="showcase-item">
              <span className="check-icon"></span>
              <span>Intuitive dashboard design</span>
            </div>
            <div className="showcase-item">
              <span className="check-icon"></span>
              <span>Real-time data visualization</span>
            </div>
            <div className="showcase-item">
              <span className="check-icon"></span>
              <span>Mobile-responsive interface</span>
            </div>
          </div>
        </div>
        <div className="showcase-image">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
            alt="Analytics Dashboard"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop';
            }}
          />
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <h2>Ready to Streamline Your Payroll?</h2>
        <p>Start managing your payroll efficiently today. No credit card required.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">Get Started Free</button>
          <button className="btn btn-secondary">Schedule a Demo</button>
        </div>
      </div>
    </div>
  );
};

export default Home;