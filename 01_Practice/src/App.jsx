import "./App.css";
import Card from "./components/card";
function App() {
  let name=["vaibhav","atul","karan"];
  return (
    <div className="container">
    {name.map((key, index) => (
      <Card key={index} name={key} />
    ))}
  </div>
  );
}

export default App;