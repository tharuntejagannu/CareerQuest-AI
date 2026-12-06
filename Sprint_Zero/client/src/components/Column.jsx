import Card from './Card.jsx';

export default function Column({ stage, apps, onMove }) {
  return (
    <section className="column" data-testid={`column-${stage.slug}`}>
      <h2>{stage.name} ({apps.length})</h2>
      {apps.map((app) => (
        <Card key={app.id} app={app} onMove={onMove} />
      ))}
    </section>
  );
}
