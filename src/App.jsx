import { Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import FactFindApp from "./components/FactFindApp/FactFindApp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppNavbar from './components/Navbar/Navbar';
import LoginPage from './components/LoginPage';
import ProtectedRoute from './ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  
  return (
    <>
      <Router>
        <AppNavbar />
        <Container style={{ paddingTop: "80px" }}>
          <Routes>
            <Route path="/*" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <FactFindApp />
              </ProtectedRoute>
              } />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </Container>
        <ToastContainer position='top-center' autoClose={3000} hideProgressBar />
      </Router>
    </>
  )
}

export default App
