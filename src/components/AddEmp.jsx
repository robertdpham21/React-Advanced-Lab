import React from 'react'

const AddEmp = () => {
  return (
    <>
    <section>
        <h2>Add New Employee</h2>
        <form>
            <label htmlFor="first_name">First Name:</label>
            <input type="text" id="first_name" name="first_name" /><br /><br />

            <label htmlFor="last_name">Last Name:</label>
            <input type="text" id="last_name" name="last_name" /><br /><br />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" /><br /><br />

            <label htmlFor="Birthdate">Birthdate:</label>
            <input type="date" id="birthdate" name="birthdate" /><br /><br />

            <button className="btn btn-primary" id="myFormButton" type="submit">
              Add Employee
            </button>
        </form>
        </section>
        <br /><br />
        <hr />
    </>
  )
}

export default AddEmp