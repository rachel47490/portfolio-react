import Header from "./components/Header";
import ProjectCounter from "./components/ProjectCounter";
import "./src/index.css";

function App() {
  return (
    <>
      <Header title="Rachel | Developer Portfolio" />
      <main>
        <ProjectCounter />
      </main>
    </>
  );
}

export default App;