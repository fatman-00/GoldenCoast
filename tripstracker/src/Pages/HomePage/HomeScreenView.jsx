
import useRouteNavigator from '../../Utils/Routes/RoutesNavigator';


const HomeScreenView = ({ showReport, toggleReport }) => {
  const navigator = useRouteNavigator();

  return (
    <div style={styles.container}>
      <h2>Screen 1 - Display all info screen</h2>

      <div style={styles.grid}>
        <button style={styles.button} onClick={navigator.goToTripForm}>Enter Info</button>

        {showReport && (
          <button style={styles.button}>Generate Report</button>
        )}

        <button style={styles.button}>Calendar for Upcoming Trip</button>

        <div style={styles.dataTable}>
          <h4>Vehicle Details Servicing</h4>
          <div style={styles.tablePlaceholder}>Data Table</div>
        </div>
      </div>

      <button onClick={toggleReport} style={styles.toggleBtn}>
        {showReport ? 'Hide' : 'Show'} Report
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    fontFamily: 'Arial',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridGap: '1.5rem',
    marginTop: '2rem',
  },
  button: {
    padding: '1rem',
    fontSize: '1rem',
    borderRadius: '8px',
    backgroundColor: '#3f51b5',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
  toggleBtn: {
    marginTop: '2rem',
    padding: '0.8rem 1.2rem',
    backgroundColor: '#616161',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  dataTable: {
    padding: '1rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
  },
  tablePlaceholder: {
    marginTop: '0.5rem',
    height: '100px',
    backgroundColor: '#e0e0e0',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
};

export default HomeScreenView;
