function Card({ titulo, children }) {
    return (
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>{titulo}</h3>
        {children}
      </div>
    );
  }
  
  export default Card;