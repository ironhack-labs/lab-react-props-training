function Greetings({ lang, children }) {
  const greetings = {
    de: 'Hallo',
    en: 'Hello',
    es: 'Hola',
    fr: 'Bonjour',
  };

  const prefix = greetings[lang] || 'Hello';

  return (
    <div style={{ border: '1px solid #000', padding: '8px 12px', marginBottom: '10px' }}>
      {prefix} {children}
    </div>
  );
}

export default Greetings;