function IdCard({ lastName, firstName, gender, height, birth, picture }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '16px',
        border: '1px solid #000',
        padding: '8px',
        marginBottom: '10px',
      }}
    >
      <img
        src={picture}
        alt={`${firstName} ${lastName}`}
        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
      />
      <div>
        <p style={{ margin: '2px 0' }}>
          <strong>First name:</strong> {firstName}
        </p>
        <p style={{ margin: '2px 0' }}>
          <strong>Last name:</strong> {lastName}
        </p>
        <p style={{ margin: '2px 0' }}>
          <strong>Gender:</strong> {gender}
        </p>
        <p style={{ margin: '2px 0' }}>
          <strong>Height:</strong> {height / 100}m
        </p>
        <p style={{ margin: '2px 0' }}>
          <strong>Birth:</strong> {birth.toDateString()}
        </p>
      </div>
    </div>
  );
}

export default IdCard;