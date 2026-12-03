import { useState } from 'react';

type AbsenceFormProps = {
  onSubmit: (date: string) => void;
};

export default function AbsenceForm({ onSubmit }: AbsenceFormProps) {
  const [date, setDate] = useState(new Date().toLocaleDateString('sv-SE'));

  function handleSubmit() {
    if (!date) return;

    onSubmit(date);
  }

  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h3>Ilmoita poissaolosta</h3>
          <p>Valitse päivä, jolloin et pysty tekemään työvuoroasi.</p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          Poissaolopäivä
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
      </div>

      <button className="secondary-button" onClick={handleSubmit}>
        Lähetä poissaoloilmoitus
      </button>
    </section>
  );
}
