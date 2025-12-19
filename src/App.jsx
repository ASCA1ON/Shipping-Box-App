import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import AddBox from './pages/AddBox';
import BoxList from './pages/BoxList';
import './App.css'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/add-box" />} />
        <Route path="/add-box" element={<AddBox />} />
        <Route path="/box-list" element={<BoxList />} />
      </Routes>
    </>
  )
}

export default App
