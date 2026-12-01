import { useEffect, useState } from 'react';
import './App.css';

const API_URL = '/api/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const emptyForm = {
    name: '',
    email: '',
    department: '',
    salary: ''
  };

  const [formData, setFormData] = useState(emptyForm);

  // Fetch employees
  const fetchEmployees = async () => {
    setError('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Could not load employees.');
      }

      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError(
        `${err.message} Make sure backend is running on port 5000.`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle form inputs
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  // Open Add form
  const openAddForm = () => {
    setEditId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // Open Edit form
  const openEditForm = (employee) => {
    setEditId(employee.id);

    setFormData({
      name: employee.name ?? '',
      email: employee.email ?? '',
      department: employee.department ?? '',
      salary: employee.salary ?? ''
    });

    setShowForm(true);
  };

  // Close popup
  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData(emptyForm);
  };

  // Add or Update employee
  const handleSubmit = async (event) => {
    event.preventDefault();

    const isEditing = editId !== null;

    const url = isEditing
      ? `${API_URL}/${editId}`
      : API_URL;

    try {
      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          salary: Number(formData.salary)
        })
      });

      if (!response.ok) {
        throw new Error('Could not save employee.');
      }

      closeForm();
      await fetchEmployees();

    } catch (err) {
      setError(err.message);
    }
  };

  // Delete employee
  const handleDelete = async (employee) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.name}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/${employee.id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error('Could not delete employee.');
      }

      await fetchEmployees();

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container">

      <header className="page-header">
        <div>
          <p className="eyebrow">EMPLOYEE PORTAL</p>
          <h1>Employee Management System</h1>
          <p className="subtitle">
            Manage your team in one place.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={openAddForm}
        >
          + Add Employee
        </button>
      </header>

      {/* Employee Count */}
      <section className="summary-card">
        <span className="summary-label">
          Total Employees
        </span>

        <strong className="summary-number">
          {employees.length}
        </strong>
      </section>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {/* Employee Table */}
      <section className="panel">

        <div className="panel-heading">
          <div>
            <h2>Employee List</h2>
            <p>View and manage employee details.</p>
          </div>

          <button
            className="secondary-btn"
            onClick={fetchEmployees}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="empty-state">
            Loading employees...
          </p>
        ) : employees.length === 0 ? (
          <p className="empty-state">
            No employees found. Add your first employee.
          </p>
        ) : (

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td className="employee-name">
                      {employee.name}
                    </td>
                    <td>{employee.email}</td>
                    <td>{employee.department || '—'}</td>
                    <td>
                      {Number(employee.salary).toLocaleString()}
                    </td>

                    <td>
                      <div className="actions">

                        <button
                          className="edit-btn"
                          onClick={() => openEditForm(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(employee)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>

      {/* Add / Edit Popup */}
      {showForm && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeForm();
            }
          }}
        >

          <section className="modal">

            <div className="modal-heading">
              <div>
                <p className="eyebrow">
                  {editId !== null ? 'UPDATE RECORD' : 'NEW RECORD'}
                </p>

                <h2>
                  {editId !== null
                    ? 'Edit Employee'
                    : 'Add New Employee'}
                </h2>
              </div>

              <button
                className="close-btn"
                onClick={closeForm}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>
                Employee Name
                <input
                  name="name"
                  placeholder="Employee Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Department
                <input
                  name="department"
                  placeholder="Department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Salary
                <input
                  name="salary"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </label>

              <div className="modal-actions">

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                >
                  {editId !== null
                    ? 'Update Employee'
                    : 'Save Employee'}
                </button>

              </div>

            </form>
          </section>
        </div>
      )}

    </main>
  );
}

export default App;

