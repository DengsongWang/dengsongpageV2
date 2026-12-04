import { render, screen } from '@testing-library/react';
import App from './App';
import { sections } from './content';

test('renders the name, the section index and every section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Dengsong (Dylan) Wang'
  );
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(
    sections.length
  );
  for (const s of sections) {
    expect(document.getElementById(s.id)).toBeInTheDocument();
  }
});
