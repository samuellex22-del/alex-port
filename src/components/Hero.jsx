function Hero() {
  const sectionStyle = {
    textAlign: "center",
    marginBottom: "50px",
    padding: "60px 20px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    color: "white"
  };

  const buttonStyle = {
    padding: "12px 24px",
    marginTop: "15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#ff7a18",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold"
  };

  return (
    <section style={sectionStyle}>
      <h1 style={{fontSize:"40px", marginBottom:"10px"}}>
        Your Name
      </h1>

      <p style={{fontSize:"18px"}}>
        Frontend Developer | React Developer
      </p>

      <button style={buttonStyle}>
        Contact Me
      </button>
    </section>
  );
}

export default Hero;