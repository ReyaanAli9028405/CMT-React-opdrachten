import { BrowserRouter, Route, Routes } from 'react-router';
import Navigation from './pages/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import NoPage from './pages/NoPage';
import contact from './pages/contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NoPage />} />
          <Route path="contact" element={<contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;