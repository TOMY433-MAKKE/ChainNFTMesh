// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTMesh title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTMesh/i);
    expect(titleElement).toBeInTheDocument();
});
