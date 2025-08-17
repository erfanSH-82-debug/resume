import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import './App.css';
import NavBar from './Component/NavBar';
import About from './Pages/About';
import Works from './Pages/Works';
import Blog from './Pages/Blog';
import Contact from './Pages/Contact';
import Resume from './Pages/Resume';
import { useTheme } from './Hooks/useTheme';

function App() {

  const {mode} = useTheme()

  return (
    <div className={`app ${mode}`}>
      <Router>
        <NavBar/>
        <Routes>
          <Route path='/' element={<About/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/works' element={<Works/>}/>
          <Route path='/blog' element={<Blog/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/resume' element={<Resume/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
