export default function Section({ title, children, ...props }) {
  // ... is called "Rest property". This syntax groups all remaining object
  // properties into a new object(named "props" in this case)

  // esto nos sirve para no perder el estilo, ya que el estilo en el css esta asociado
  // el id = "examples", entonces lo que hace es traer esas propiedades para no perderlo
  
  return (
    <section {...props}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
