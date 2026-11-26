import './App.css'
import Movie from './component/Movie.jsx'
import Navbar from './component/Navbar.jsx'
function App() {
  
  return (
    <>
     <Navbar/>
    <h1>Navbar</h1>
    <Navbar/>
    <Movie title="batman" author="Joker"></Movie>
    </>
  )
}

export default App
