import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css';

import PatientsPage from './pages/PatientsPage/PatientsPage';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PatientsPage />} />
            </Routes>
        </BrowserRouter>
    );
}
