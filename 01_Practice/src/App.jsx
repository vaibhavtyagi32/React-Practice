import "./App.css";
import Card from "./components/card";
import Navbar from "./components/Navbar";
function App() {
  let name=["vaibhav","atul","karan"];
  return (
    <>
    <Navbar/>
    <div className="container">
      {name.map((key, index) => (
        <Card key={index} name={key} />
      ))}
    </div>
    </>
  );
}

export default App;