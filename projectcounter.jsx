import { useState } from "react";

function ProjectCounter() {
  const [count, setCount] = useState(3);

  return (
    <section>
      <h2>Visible projects: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(Math.max(0, count - 1))}>Remove</button>
    </section>
  );
}

export default ProjectCounter;