import { useState } from 'react';
import SalaryList from './SalaryList';
import './Payroll.css';

const Payroll = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ 
    name: "", 
    role: "", 
    salary: "" 
  });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addEmployee = () => {
    if (!form.name || !form.role || !form.salary) {
      alert('Please fill all fields');
      return;
    }
    
    const newEmployee = { 
      id: Date.now(), 
      ...form,
      salary: parseFloat(form.salary).toFixed(2)
    };
    
    setEmployees([...employees, newEmployee]);
    setForm({ name: "", role: "", salary: "" });
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(e => e.id !== id));
  };

  const editEmployee = (emp) => {
    setEditId(emp.id);
    setForm(emp);
  };

  const updateEmployee = () => {
    setEmployees(
      employees.map(e =>
        e.id === editId ? { 
          id: editId, 
          ...form,
          salary: parseFloat(form.salary).toFixed(2)
        } : e
      )
    );
    setEditId(null);
    setForm({ name: "", role: "", salary: "" });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({ name: "", role: "", salary: "" });
  };
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalSalary = employees.reduce((sum, emp) => 
    sum + parseFloat(emp.salary || 0), 0
  );
  return (
    <div className="payroll-container">
      <div className="payroll-header">
        <h2>Employee Payroll Management</h2>
        <p>Manage employee records and calculate salaries efficiently</p>
      </div>
      <div className="payroll-content">
        {/* Employee Form Section */}
        <div className="form-section">
          <div className="form-card">
            <h3>{editId ? 'Edit Employee' : 'Add New Employee'}</h3>
            
            <div className="form-group">
              <label>Employee Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Role/Position *</label>
              <input
                type="text"
                name="role"
                placeholder="Enter job role"
                value={form.role}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Monthly Salary (₹) *</label>
              <input
                type="number"
                name="salary"
                placeholder="Enter monthly salary"
                value={form.salary}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-actions">
              {editId ? (
                <>
                  <button onClick={updateEmployee} className="btn btn-primary">
                    Update Employee
                  </button>
                  <button onClick={cancelEdit} className="btn btn-secondary">
                    Cancel
                  </button>
                </>
              ) : (
                <button onClick={addEmployee} className="btn btn-primary">
                  Add Employee
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Employee List Section */}
        <div className="list-section">
          <div className="list-header">
            <div>
              <h3>Employee List</h3>
              <p className="employee-count">
                {employees.length} employee{employees.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="list-controls">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon"></span>
              </div>
              
              {employees.length > 0 && (
                <div className="total-salary">
                  <span className="total-label">Total Monthly:</span>
                  <span className="total-amount">₹{totalSalary.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>

          {employees.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h4>No Employees Yet</h4>
              <p>Add your first employee using the form above</p>
            </div>
          ) : (
            <div className="employee-grid">
              {filteredEmployees.map((emp) => (
                <div key={emp.id} className="employee-card">
                  <div className="employee-info">
                    <div className="employee-avatar">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="employee-details">
                      <h4>{emp.name}</h4>
                      <p className="employee-role">{emp.role}</p>
                      <p className="employee-salary">₹{parseFloat(emp.salary).toLocaleString()}/month</p>
                    </div>
                  </div>
                  <div className="employee-actions">
                    <button
                      onClick={() => editEmployee(emp)}
                      className="btn-action btn-edit"
                      title="Edit Employee"
                    >
                       Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete ${emp.name}?`)) {
                          deleteEmployee(emp.id);
                        }
                      }}
                      className="btn-action btn-delete"
                      title="Delete Employee"
                    >
                       Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Salary Calculator Section */}
        <div className="calculator-section">
          <SalaryList />
        </div>
      </div>
    </div>
  );
};

export default Payroll;