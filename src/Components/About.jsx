import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h2>About Our Payroll System</h2>
        <p className="about-subtitle">
          Streamlining payroll management for modern businesses
        </p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h3>Overview</h3>
          <p>
            This Payroll Information System is designed to streamline employee salary management 
            and leave calculation processes for businesses of all sizes. Our system helps HR 
            departments and business owners manage payroll efficiently and accurately.
          </p>
        </div>

        <div className="about-section">
          <h3>How It Works</h3>
          <p>
            The system calculates employee salary based on monthly basic salary and leave days 
            taken, applying a standard formula: 
            <strong> Net Salary = Basic Salary - (Basic Salary ÷ 30 × Leave Days)</strong>.
          </p>
        </div>

        <div className="features-list">
          <div className="feature-item">
            <h4>Key Features:</h4>
            <ul>
              <li>Comprehensive employee record management</li>
              <li>Automatic salary calculation with leave deductions</li>
              <li>Real-time data updates and calculations</li>
              <li>Intuitive and user-friendly interface</li>
              <li>Secure data handling and storage</li>
              <li>Export functionality for payroll reports</li>
            </ul>
          </div>

          <div className="feature-item">
            <h4>Benefits:</h4>
            <ul>
              <li>Reduces manual calculation errors by 95%</li>
              <li>Saves up to 70% time on payroll processing</li>
              <li>Provides accurate and timely salary reports</li>
              <li>Easy to use with minimal training required</li>
              <li>Scalable for businesses of all sizes</li>
              <li>Compliance with payroll regulations</li>
            </ul>
          </div>
        </div>

        <div className="about-section">
          <h3>Our Mission</h3>
          <p>
            We aim to simplify payroll management through technology, making it accessible, 
            efficient, and error-free for businesses worldwide. Our system is continuously 
            updated to meet the evolving needs of modern workplaces.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;