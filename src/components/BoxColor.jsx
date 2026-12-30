function toHex(value) {
  const clamped = Math.max(0, Math.min(255, value));
  return clamped.toString(16).padStart(2, '0');
}

function BoxColor({ r, g, b }) {
  const rgbString = `rgb(${r}, ${g}, ${b})`;
  const hexString = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  const isLight = r * 0.299 + g * 0.587 + b * 0.114 > 150;

  return (
    <div
      style={{
        backgroundColor: rgbString,
        color: isLight ? '#000' : '#fff',
        border: '1px solid #000',
        padding: '16px',
        marginBottom: '10px',
        textAlign: 'center',
      }}
    >
      <p style={{ margin: 0 }}>{rgbString}</p>
      <p style={{ margin: 0 }}>{hexString}</p>
    </div>
  );
}

export default BoxColor;