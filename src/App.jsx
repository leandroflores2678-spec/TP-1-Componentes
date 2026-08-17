import Navbar from "./components/Navbar/navbar";
import Main from "./components/Main/main";
import Footer from "./components/footer/footer";
import './App.css';

function App() {
  return (
    <>
      <Navbar
        titulo="Foro EAM"
        links={["Inicio", "Notas", "Maniobras", "Noticias"]}
      />

      <Main
        titulo="Foro EAM - Fuerza Aérea Argentina"
        descripcion="Foro interno de la Escuela de Aviación Militar. Novedades, maniobras y comunicados."
        items={["Novedades", "Maniobras", "Comunicados"]}
      />

      <Footer
        texto="Todos los derechos reservados - Foro EAM"
        anio="2026"
      />
    </>
  );
}

export default App;
