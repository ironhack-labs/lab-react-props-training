function CreditCard({
  type,
  number,
  expirationMonth,
  expirationYear,
  bank,
  owner,
  bgColor,
  color,
}) {
  const lastFour = number.slice(-4);
  const month = String(expirationMonth).padStart(2, '0');
  const year = String(expirationYear).slice(-2);

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color,
        borderRadius: '10px',
        padding: '20px',
        width: '300px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '18px',
      }}
    >
      <div style={{ textAlign: 'right', fontWeight: 700, letterSpacing: '1px' }}>{type}</div>
      <div style={{ fontSize: '20px', letterSpacing: '2px', textAlign: 'center' }}>
        •••• •••• •••• {lastFour}
      </div>
      <div style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>
            Expires {month}/{year}
          </span>
          <span>{bank}</span>
        </div>
        <div>{owner}</div>
      </div>
    </div>
  );
}

export default CreditCard;