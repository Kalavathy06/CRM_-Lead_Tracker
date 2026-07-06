import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LeadProvider } from './context/LeadContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { AddLead } from './pages/AddLead';
import { EditLead } from './pages/EditLead';

function App() {
  return (
    <LeadProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add" element={<AddLead />} />
              <Route path="/edit/:id" element={<EditLead />} />
            </Routes>
          </main>
        </div>
      </Router>
    </LeadProvider>
  );
}

export default App;
