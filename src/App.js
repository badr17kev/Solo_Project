import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Pages/Home';
import Teams from './Pages/Teams';
import TeamDetails from './Pages/TeamDetails';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/teams' element={<Teams/>} />
      <Route path='/teams/:id' element={<TeamDetails/>} />
      {
      /*
      <Route path='' element={} />*/
      } 
    </Routes>
  );
}

export default App;
