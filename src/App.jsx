import Questions from "./components/questions";
import UserChoice from "./components/welcomescreen";
import background from "./assets/background.png";
import CompleteBoard from "./components/completeboard";
import Packages from "./components/money";
import IntroPage from "./components";
import ProtectedRoute from "./components/protectedroute";
import Login from "./components/loginpage/login";
import "devicon/devicon.min.css";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import NotFound from "./components/loginpage/NotFound";
import InvalidCredentials from "./components/NotUser";
import SuccessLogin from "./components/loginpage/sucesslogin";
import QuestionsPreparing from "./components/questionsperparing";
import Signup from "./components/loginpage/signup";
import UserBoard from "./recentcmponents/userpage";
import Payment from "./components/payment";
import PaymentSuccess from "./components/paymentsucess";

function App() {
  return (
    <>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/choices" element={<UserChoice />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/sucesslogin" element={<SuccessLogin />}></Route>
          <Route path="/results" element={<CompleteBoard />} />
          <Route path="/userboard" element={<UserBoard />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
        </Route>
        <Route path="/" element={<IntroPage />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/invalid" element={<InvalidCredentials />}></Route>
        <Route path="/login" element={<Login />} />
        <Route path="/offers" element={<Packages />} />
        <Route path="/loading" element={<QuestionsPreparing />}></Route>
      </Routes>
      <main className="app-background">
        <img id="img" src={background} alt="Background" />
      </main>
    </>
  );
}

export default App;
