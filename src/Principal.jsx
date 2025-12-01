import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./principal.css";
function P0(props) {
  return (
    <div className="padre1">
      <h1>hello word</h1>
    </div>
  );
}

function Prinipal(props) {
  return (
    <div className="padre">
      <div className="titulo">
        <h1 className="text-center mt-5">Hello word</h1>
      </div>
      <div className="nav">
        <span>
          <Link to="/">Inicio</Link>
        </span>
      </div>
      <div className="contenido">
        <Routes>
          <Route path="/" element={<P0 />}></Route>
        </Routes>
      </div>
    </div>
  );
}
export default Prinipal;
