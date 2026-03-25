// components/BookCover.jsx
import { useState } from "react";
import { C } from "../constants/data";

export default function BookCover({ book, size = "medium", onClick }) {
  const [imageError, setImageError] = useState(false);
  
  const sizes = {
    small: { width: 80, height: 120, fontSize: 40 },
    medium: { width: 120, height: 180, fontSize: 56 },
    large: { width: 160, height: 240, fontSize: 72 },
    xlarge: { width: 200, height: 300, fontSize: 88 }
  };
  
  const { width, height, fontSize } = sizes[size];
  
  const handleImageError = () => {
    setImageError(true);
  };
  
  return (
    <div 
      onClick={onClick}
      style={{ 
        cursor: onClick ? "pointer" : "default",
        flexShrink: 0,
        transition: "transform 0.2s ease",
        ...(onClick && {
          ":hover": {
            transform: "scale(1.05)"
          }
        })
      }}
    >
      {book.coverImage && !imageError ? (
        <img 
          src={book.coverImage} 
          alt={book.title}
          style={{
            width,
            height,
            objectFit: "cover",
            borderRadius: 12,
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            border: `2px solid ${C.border2}`,
            transition: "all 0.3s ease"
          }}
          onError={handleImageError}
        />
      ) : (
        <div style={{
          width,
          height,
          background: book.color || C.accentBg,
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize,
          border: `2px solid ${C.border2}`,
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
        }}>
          {book.emoji}
        </div>
      )}
    </div>
  );
}