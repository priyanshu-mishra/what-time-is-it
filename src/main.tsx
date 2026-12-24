import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'what-time';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="what-time">
    <h1 className="sr-only">What time is it: Twelve clocks that agree on the time and nothing else.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/what-time-is-it">Code</a></nav>
    <Room />
  </main>,
);
