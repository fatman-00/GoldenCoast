import React, { useState } from 'react';

const GenericForm = ({ fields, onSubmit }) => {
  const initialState = fields.reduce((acc, field) => {
    acc[field.name] = '';
    return acc;
  }, {});

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div style = {styles.background}>
      <div style={styles.page}>
          <form onSubmit={handleSubmit} style={styles.form}>
            {fields.map((field) => (
              <div key={field.name} style={styles.field}>
                <label style={styles.label}>{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  style={styles.input}
                />
              </div>
            ))}
            <button type="submit" style={styles.button}>Submit</button>
          </form>
        </div>
    </div>
    
  );
};

// Dark mode styles
const styles = {
  page: {
    minHeight: '75vh',
    height: '10vh',
    backgroundColor: '#121212',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    
  },
  background :{
    backgroundColor: '#121212',
    minHeight: '100vh',
  },
  form: {
    width: '100%',
    maxWidth: '400px',
    padding: '2rem',
    borderRadius: '10px',
    backgroundColor: '#1e1e1e',
    boxShadow: '0 0 10px rgba(0,0,0,0.5)',
  },
  field: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#ccc',
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    borderRadius: '6px',
    border: '1px solid #444',
    backgroundColor: '#2c2c2c',
    color: '#fff',
  },
  button: {
    width: '100%',
    padding: '0.8rem',
    backgroundColor: '#3f51b5',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default GenericForm;
