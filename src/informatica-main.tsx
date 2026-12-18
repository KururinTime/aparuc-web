import { createRoot, hydrateRoot } from 'react-dom/client';
import { Informatica } from './Informatica';
import './styles.css';

const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, <Informatica />);
else createRoot(root).render(<Informatica />);
