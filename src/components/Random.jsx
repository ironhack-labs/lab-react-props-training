function Random({ min, max }) {
  const randomValue = Math.floor(Math.random() * (max - min + 1)) + min;

  return (
    <div style={{ border: '1px solid #000', padding: '8px 12px', marginBottom: '10px' }}>
      Random value between {min} and {max} =&gt; {randomValue}
    </div>
  );
}

export default Random;