import { GiftDemo } from './GiftDemo';

const steps = [
  {
    title: 'Alguien te envía un regalo',
    desc: 'Rosa, TikTok, Dona, León… Livecoins lo detecta en tu LIVE en el momento en que llega.',
  },
  {
    title: 'Livecoins hace lo que elegiste',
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
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="eyebrow">Cómo funciona</span>
            <h2 className="title">Un regalo entra. Algo pasa en tu juego.</h2>
          </div>
          <p className="lead">
            Así de directo. No copias códigos ni configuras servidores: conectas tu cuenta y eliges qué
            hace cada regalo.
          </p>
        </div>

        <ol className="flow">
          {steps.map((s, n) => (
            <li key={s.title} className="glass">
              <span className="flow-n">{n + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>

        <GiftDemo />
      </div>
    </section>
  );
}
