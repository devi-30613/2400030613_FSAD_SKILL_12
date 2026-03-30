import React, { useState } from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';

function App () {
  const [editStudent, setEditStudent] = useState( null );
  const [refresh, setRefresh] = useState( false );

  const handleSave = () => {
    setEditStudent( null );
    setRefresh( !refresh );
  };

  return (
    <div style={{
      maxWidth: '900px', margin: '30px auto',
      fontFamily: 'Arial', padding: '20px'
    }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>
        Student Management System
      </h1>
      <StudentForm
        editStudent={editStudent}
        onSave={handleSave}
      />
      <StudentList
        onEdit={setEditStudent}
        refresh={refresh}
      />
    </div>
  );
}

export default App;
