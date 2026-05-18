/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Majors from './pages/Majors';
import Companies from './pages/Companies';
import FieldVisits from './pages/FieldVisits';
import Reports from './pages/Reports';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Layout><Dashboard /></Layout>} />
            <Route path="/students" element={<Layout><Students /></Layout>} />
            <Route path="/majors" element={<Layout><Majors /></Layout>} />
            <Route path="/companies" element={<Layout><Companies /></Layout>} />
            <Route path="/visits" element={<Layout><FieldVisits /></Layout>} />
            <Route path="/reports" element={<Layout><Reports /></Layout>} />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}
