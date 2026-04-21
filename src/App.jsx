import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import JobBoard from "./components/JobBoard";
import Footer from "./components/Footer";
import { user } from "./data";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <ProfileSection {...user} />  
      <JobBoard />
      <Footer />
    </>
  );
}

export default App;