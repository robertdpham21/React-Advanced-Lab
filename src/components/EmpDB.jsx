import React from 'react';

const EmpDB = ({ employees = [], onDelete, onEdit }) => {
  
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { month: 'short', day: '2-digit', year: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
  };

  return (
    <section>
        <h2>Employee List</h2>
        <table id="employeeTable">
            <thead>
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Birthdate</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="employeeRows">
                {employees.map((emp) => (
                  <tr key={emp.id}>
                      <td>{emp.firstName}</td>
                      <td>{emp.lastName}</td>
                      <td>{emp.email}</td>
                      <td>{formatDate(emp.birthdate)}</td>
                      <td>{emp.salary}</td>
                      <td>
                          <button onClick={() => onEdit(emp)}>Edit</button>
                          <button onClick={() => onDelete(emp.id)}>Delete</button>
                      </td>
                  </tr>
                ))}
            </tbody>
        </table>
    </section>
  );
}

export default EmpDB;