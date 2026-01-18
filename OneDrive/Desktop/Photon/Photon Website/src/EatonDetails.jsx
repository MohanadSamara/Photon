import Header from './Header/Header';
import Footer from './Footer/Footer';

function EatonDetails() {
    return (
        <div>
            <Header />
            <div style={{ padding: '20px' }}>
                <h1>Eaton Details</h1>
                <p>Eaton is a power management company providing energy-efficient solutions.</p>
                <p>More details about Eaton...</p>
            </div>
            <Footer />
        </div>
    );
}

export default EatonDetails;