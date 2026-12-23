import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'what-time';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="what-time">
    <h1 className="sr-only">What time is it</h1>
    <Room />
  </main>,
);
