import ComponenteTres from "./ComponenteTres"

function ComponenteDos() {
  return (
    <div className="componente-dos">
      <div className="contenedor-tres">
        <ComponenteTres titulo="TÍTULO" />
        <ComponenteTres titulo="TÍTULO" />
        <ComponenteTres titulo="TÍTULO" />
        <ComponenteTres titulo="TÍTULO" />
      </div>
      <div className="footer-dos">componente 2</div>
    </div>
  )
}

export default ComponenteDos
