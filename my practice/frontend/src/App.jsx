import User from "./Components/User";
import Skill from "./Components/Skill";
import Project from "./Components/Project";

import "./App.css"

const App = () => {
  return (
    <div>
    <h1 className="hedding">This is my portfolio</h1>
      <User />
      <Skill />
      <Project />
    </div>
  );
};

export default App;