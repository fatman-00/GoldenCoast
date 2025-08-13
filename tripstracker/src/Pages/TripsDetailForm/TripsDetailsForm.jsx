import CustomForm from '../../Component/Form/CustomForm';


const TripsDetailsForms = () => {
    const formField = [
        { name: 'name', label: 'Full Name', type: 'text', required: true },
        { name: 'email', label: 'Email Address', type: 'email', required: true },
        { name: 'tripDate', label: 'Trip Date', type: 'date' },
        { name: 'dropOff' , label : 'Drop Off Location' , type : 'string'},
        { name: 'vehicleId', label: 'Vehicle Number', type: 'string' },
        { name: 'Company', label :'Company', type :'picklist' },
        { name : 'Notes' , label : 'Note' , type :'String'}
    ]
    const handleFormSubmit = (data) => {

        console.log('Form Submitted:', data);
        // Submit to API or store in local state
    };

   return (
    <div>
      <header style={styles.header}>
       <h1 style={styles.title}>Enter Trip/Vehicle Info</h1>
      </header>
      <CustomForm fields= {formField} onSubmit={handleFormSubmit}/>
    
    </div>
  );
}
const styles = {
  header: {
    backgroundColor: '#1e1e1e',
    color: '#ffffff',
    padding: '1.5rem',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.4)',
  },
  title: {
    margin: 0,
    fontSize: '1.8rem',
    fontWeight: 'bold',
  },
};


export default TripsDetailsForms