import React, { useState } from 'react';

function StarFilter({ onChange }) {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);

  const handleClick = (rate) => {
    setSelected(rate);
    onChange(rate); // ya no hay que dividir por 20, trabajamos directamente con 0–5
  };

  const handleMouseEnter = (rate) => {
    setHovered(rate);
  };

  const handleMouseLeave = () => {
    setHovered(0);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', cursor: 'pointer' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          style={{
            fontSize: '30px',
            color: (hovered || selected) >= star ? '#FFD700' : '#ccc',
            transition: 'color 0.2s',
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarFilter;
