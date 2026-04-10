import Header from "./header";
import Toolbar from "./Toolbar";
import Button from "./button";
import Total from "./Total";
import list from "./list";

function App() {
  
  

  return (

      <div>
      <Header/>
      <Toolbar/>
      <button label="Submit"/>
      <button label="Cancel"/>
      <Total price={100} />
      <list/>
      </div>

  );
}

export default App;
