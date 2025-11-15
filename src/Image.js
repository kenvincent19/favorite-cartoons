import React from "react";

function Image({ src, alt, size, label }) {
  return (
    <div style={{ textAlign: "center", margin: "1rem" }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          display: "block",
          margin: "0 auto"
        }}
      />
      <p
        style={{
          marginTop: "0.5rem",
          fontSize: "1.1rem",
          color: "white",
          fontWeight: "500"
        }}
      >
        {label}
      </p>
    </div>
  );
}

export default Image;
