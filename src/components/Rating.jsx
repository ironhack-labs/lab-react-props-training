function Rating({ children }) {
  const filledCount = Math.round(Number(children));
  const stars = Array.from({ length: 5 }, (_, idx) => (idx < filledCount ? '★' : '☆')).join('');

  return <div style={{ fontSize: '24px', letterSpacing: '2px' }}>{stars}</div>;
}

export default Rating;