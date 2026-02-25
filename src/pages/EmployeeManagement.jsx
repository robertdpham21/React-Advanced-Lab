import React, { useState } from 'react';
import EmpDB from '../components/EmpDB';
import AddEmp from '../components/AddEmp';

const EmployeeManagement = () => {
  //Holding the employee data in state
  const [employees, setEmployees] = useState([
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', birthdate: '1980-04-01', salary: '50000' },
    { id: 2, firstName: 'Clint', lastName: 'Tuttle', email: 'clint@mail.com', birthdate: '1980-08-06', salary: '45321' }
  ]);

  const [editingEmployee, setEditingEmployee] = useState(null);

  // Add 
  const handleAddEmployee = (newEmp) => {
    setEmployees([...employees, { ...newEmp, id: Date.now() }]);
  };

  // Delete 
  const handleDeleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  // Edit/Update
  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
  };

  const handleUpdateEmployee = (updatedEmp) => {
    setEmployees(employees.map(emp => emp.id === updatedEmp.id ? updatedEmp : emp));
    setEditingEmployee(null);
  };

  return (
    <>
      <EmpDB 
        employees={employees} 
        onDelete={handleDeleteEmployee} 
        onEdit={handleEditClick} 
      />
      <AddEmp 
        onAdd={handleAddEmployee} 
        onUpdate={handleUpdateEmployee} 
        editingEmployee={editingEmployee} 
      />
    
    </>
  );
}

export default EmployeeManagement;