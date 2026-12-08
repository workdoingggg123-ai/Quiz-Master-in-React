import Questions from "./components/questions";
import UserChoice from "./components/welcomescreen";
import background from "./assets/background.png";
import CompleteBoard from "./components/completeboard";
import Packages from "./components/money";
import IntroPage from "./components";
import "devicon/devicon.min.css";
import "./App.css";
import { Routes, Route } from "react-router-dom";

function App() {

  return (

    <>
    <Routes>
  <Route path="/" element={<IntroPage/>} />
  <Route path="/choices" element={<UserChoice/>}/>
  <Route path="/questions" element={<Questions />} />
  <Route path="/offers" element  = {<Packages/>}/>
  <Route path="/results" element={<CompleteBoard />} />
</Routes>
   <main className="app-background">
            <img id="img" src={background} alt="Background" />
          </main>
    </>
  );
}

export default App;