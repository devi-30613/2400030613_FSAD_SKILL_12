import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StudentForm ( { editStudent, onSave } ) {
  const [student, setStudent] = useState( {
    name: '', email: '', course: ''
  } );

  useEffect( () => {
    if ( editStudent ) {
      setStudent( editStudent );
    } else {
      setStudent( { name: '', email: '', course: '' } );
    }
  }, [editStudent] );

  const handleChange = ( e ) => {
    setStudent( { ...student, [e.target.name]: e.target.value } );
  };

  const handleSubmit = () => {
    if ( !student.name || !student.email || !student.course ) {
      alert( "Please fill all fields!" );
      return;
    }

    if ( editStudent ) {
      // Update
      axios.put( `http://localhost:8080/students/${student.id}`,
        student )
        .then( () => onSave() )
        .catch( err => console.error( err ) );
    } else {
      // Add
      axios.post( 'http://localhost:8080/students', student )
        .then( () => onSave() )
        .catch( err => console.error( err ) );
    }
  };

  return (
    <div style={{
      marginBottom: '20px', padding: '15px',
      border: '1px solid #ddd', borderRadius: '8px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2>{editStudent ? 'Update Student' : 'Add Student'}</h2>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={student.name}
          onChange={handleChange}
          style={{
            padding: '8px', flex: '1',
            border: '1px solid #ccc', borderRadius: '4px'
          }}
        />
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          style={{
            padding: '8px', flex: '1',
            border: '1px solid #ccc', borderRadius: '4px'
          }}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
          style={{
            padding: '8px', flex: '1',
            border: '1px solid #ccc', borderRadius: '4px'
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            padding: '8px 20px',
            backgroundColor: editStudent ? '#ffc107' : '#28a745',
            color: editStudent ? 'black' : 'white',
            border: 'none', borderRadius: '4px', cursor: 'pointer'
          }}>
          {editStudent ? 'Update' : 'Add Student'}
        </button>
      </div>
    </div>
  );
}

export default StudentForm;
