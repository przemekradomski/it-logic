import { useState } from 'react';

function SpecificationEditor({ initialSpecifications = [] }) {
  const [rows, setRows] = useState(() => initialSpecifications.length
    ? initialSpecifications.map(({ name = '', value = '' }) => ({ name, value }))
    : [{ name: '', value: '' }]);

  const updateRow = (index, key, value) => {
    setRows((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, [key]: value } : row));
  };
  const serializedRows = JSON.stringify(rows.filter((row) => row.name.trim() || row.value.trim()));

  return (
    <div className="specification-editor">
      <span className="form-label">Specyfikacja sprzętu</span>
      <table className="specification-input-table">
        <thead><tr><th scope="col">Parametr</th><th scope="col">Wartość</th><th scope="col"><span className="visually-hidden">Akcje</span></th></tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td><input aria-label={`Parametr ${index + 1}`} value={row.name} maxLength={100} placeholder="np. Procesor" onChange={(event) => updateRow(index, 'name', event.target.value)} /></td>
              <td><input aria-label={`Wartość ${index + 1}`} value={row.value} maxLength={500} placeholder="np. Intel Core i7" onChange={(event) => updateRow(index, 'value', event.target.value)} /></td>
              <td><button type="button" className="secondary-button specification-remove" aria-label={`Usuń parametr ${index + 1}`} onClick={() => setRows((current) => current.filter((_, rowIndex) => rowIndex !== index))}>Usuń</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <input type="hidden" name="specifications" value={serializedRows} />
      <button type="button" className="primary-button specification-add" onClick={() => setRows((current) => [...current, { name: '', value: '' }])} disabled={rows.length >= 50}>+ Dodaj parametr</button>
    </div>
  );
}

export default SpecificationEditor;
