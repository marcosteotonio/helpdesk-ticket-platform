import { Activity, Database, Lock, Workflow } from 'lucide-react';
import { product, records } from './domain';
const icons = [Activity, Database, Lock, Workflow];
export default function App() { return <main>
  <section className="hero">
    <p className="eyebrow">{product.domain}</p>
    <h1>{product.title}</h1>
    <p className="lead">Aplicação full stack pronta para portfólio técnico, com produto real, arquitetura documentada, API REST, dados relacionais e interface operacional.</p>
    <div className="actions"><a href="http://localhost:3333/api/health">Health check</a><a href={`http://localhost:3333/api/${product.api}`}>Abrir API</a></div>
  </section>
  <section className="features">{product.features.map((feature, index) => { const Icon = icons[index % icons.length]; return <article key={feature}><Icon /><h2>{feature}</h2><p>Fluxo pensado para uso real, com dados rastreáveis e decisões técnicas explícitas.</p></article>; })}</section>
  <section className="table"><div className="row head"><span>Módulo</span><span>Status</span><span>Dono</span><span>Prioridade</span></div>{records.map(record => <div className="row" key={record.id}><strong>{record.name}</strong><span>{record.status}</span><span>{record.owner}</span><span>Alta</span></div>)}</section>
</main>; }
