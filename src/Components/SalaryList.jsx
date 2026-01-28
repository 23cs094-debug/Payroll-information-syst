import { useState } from 'react';
import './SalaryList.css';

const SalaryList = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    basic: "",
    leave: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const calculateSalary = () => {
    if (!form.name || !form.basic || !form.leave) {
      alert('Please fill all fields');
      return;
    }

    const basicSalary = parseFloat(form.basic);
    const leaveDays = parseFloat(form.leave);
    const netSalary = basicSalary - (basicSalary / 30) * leaveDays;

    setEmployees([
      ...employees,
      { 
        id: Date.now(), 
        name: form.name, 
        basic: basicSalary, 
        leave: leaveDays, 
        netSalary: netSalary.toFixed(2) 
      }
    ]);

    setForm({ name: "", basic: "", leave: "" });
  };

  const clearAll = () => {
    setEmployees([]);
  };

  return (
    <div className="salary-list-container">
      <h3 className="section-title">Salary Calculator</h3>
      
      <div className="salary-form">
        <div className="form-group">
          <input 
            type="text"
            name="name" 
            placeholder="Employee Name" 
            value={form.name} 
            onChange={handleChange}
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <input 
            type="number"
            name="basic" 
            placeholder="Basic Salary (₹)" 
            value={form.basic} 
            onChange={handleChange}
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <input 
            type="number"
            name="leave" 
            placeholder="Leave Days" 
            value={form.leave} 
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="button-group">
          <button onClick={calculateSalary} className="btn btn-calculate">
            Calculate Salary
          </button>
          {employees.length > 0 && (
            <button onClick={clearAll} className="btn btn-clear">
              Clear All
            </button>
          )}
        </div>
      </div>

      <div className="salary-results">
        <h4>Calculated Salaries ({employees.length})</h4>
        {employees.length === 0 ? (
          <p className="no-data">No salaries calculated yet.</p>
        ) : (
          <div className="employee-list">
            {employees.map(emp => (
              <div key={emp.id} className="employee-card">
                <div className="employee-info">
                  <span className="employee-name">{emp.name}</span>
                  <span className="employee-details">
                    Basic: ₹{emp.basic} | Leaves: {emp.leave} days
                  </span>
                </div>
                <div className="salary-amount">
                  ₹{emp.netSalary}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SalaryList;