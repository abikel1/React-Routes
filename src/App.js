import './App.css';
import Header from './components/header';
import Side from './components/side';
import { BrowserRouter, Routes, Route } from "react-router-dom";

// דפים
import Home from './components/home';
import News from './components/news';
import Sport from './components/sport'
import Economy from './components/economy';
import Opinions from './components/opinions';
import Game from './components/game'

function App() {
  return (
    <div className="App">
        <Header />
        <div className="layout">
          <Side />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/sport" element={<Sport/>}/>
            <Route path="/economy" element={<Economy/>}/>
            <Route path="/opinions" element={<Opinions/>}/>
            <Route path="/game" element={<Game/>}/>
          </Routes>
        </div>
    </div>
  );
}

export default App;
