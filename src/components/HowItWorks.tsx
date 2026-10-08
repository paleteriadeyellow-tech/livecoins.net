import { GiftDemo } from './GiftDemo';

const steps = [
  {
    title: 'Alguien te envía un regalo',
    desc: 'Rosa, TikTok, Dona, León… Livecoins lo detecta en tu LIVE en el momento en que llega.',
  },
  {
    title: 'Tú decides qué hace cada regalo',
    desc: 'Un spawn, una explosión, un sonido o un clip. Lo configuras una vez desde el panel.',
  },
  {
    title: 'Tu audiencia lo ve pasar',
    desc: 'La acción ocurre en el juego y en tus overlays de OBS o Live Studio. El chat quiere más.',
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section">
      <div className="wrap how-grid">
        <div>
          <p className="kicker">Cómo funciona</p>
          <h2 className="h-section">Un regalo entra. Algo pasa en tu juego.</h2>
          <ol className="steps" style={{ marginTop: 34 }}>
            {steps.map((s, n) => (
              <li key={s.title} className="step">
                <span className="step-n">{n + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <GiftDemo />
      </div>
    </section>
  );
}
