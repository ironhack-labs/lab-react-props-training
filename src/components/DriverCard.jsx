import Rating from './Rating';

function DriverCard({ name, rating, img, car }) {
  return (
    <div
      style={{
        backgroundColor: '#455eb5',
        color: '#fff',
        borderRadius: '10px',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '18px',
        marginBottom: '12px',
      }}
    >
      <img
        src={img}
        alt={name}
        style={{
          width: '96px',
          height: '96px',
          borderRadius: '50%',
          objectFit: 'cover',
        }}
      />
      <div>
        <h3 style={{ margin: '0 0 4px 0' }}>{name}</h3>
        <Rating>{rating}</Rating>
        <p style={{ margin: '4px 0 0 0', fontSize: '14px' }}>
          {car.model} - {car.licensePlate}
        </p>
      </div>
    </div>
  );
}

export default DriverCard;