import "./Main.css";

import Hero from "./Hero/Hero";
import Story from "./Story/Story";
import Friends from "./Friends/Friends";
import Moments from "./Moments/Moments";

function Main() {
  return (
    <main className="main">
      <Hero />

      <div className="features">
        <Story />
        <Friends />
        <Moments />
      </div>
    </main>
  );
}

export default Main;