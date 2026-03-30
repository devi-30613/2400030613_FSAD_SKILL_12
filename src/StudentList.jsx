import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StudentList ( { onEdit, refresh } ) {
  const [students, setStudents] = useState( [] );

  useEffect( () => {
    fetchStudents();
  }, [refresh] );

  const fetchStudents = () => {
    axios.get( 'http://localhost:8080/students' )
      .then( res => setStudents( res.data ) )
      .catch( err => console.error( err ) );
  };

  const deleteStudent = ( id ) => {
    axios.delete( `http://localhost:8080/students/${id}` )
      .then( () => fetchStudents() )
      .catch( err => console.error( err ) );
  };

  return (
    <div>
      <h2>Student List</h2>
      <table border="1" cellPadding="8" width="100%">
        <thead style={{ backgroundColor: '#007bff', color: 'white' }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map( student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button
                  onClick={() => onEdit( student )}
                  style={{
                    marginRight: '5px', padding: '5px 10px',
                    backgroundColor: '#ffc107', border: 'none',
                    borderRadius: '4px', cursor: 'pointer'
                  }}>
                  Edit
                </button>
                <button
                  onClick={() => deleteStudent( student.id )}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#dc3545', color: 'white',
                    border: 'none', borderRadius: '4px',
                    cursor: 'pointer'
                  }}>
                  Delete
                </button>
              </td>
            </tr>
          ) )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
