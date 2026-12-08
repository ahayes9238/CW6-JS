import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import App from './App';

test('hello and counter', () => {
    render(<App />);
    expect(screen.getByText('Hello World!')).toBeTruthy();
    expect(screen.getByText('5')).toBeTruthy();
    for (let i = 0; i < 3; i++) fireEvent.click(screen.getByText('Increment'));
    expect(screen.getByText('8')).toBeTruthy();
});

test('search and category work independently and together', () => {
    render(<App />);
    const search = screen.getByLabelText('Search produce');
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
    fireEvent.change(search, { target: { value: 'APP' } });
    expect(screen.getByText('Apple')).toBeTruthy();
    expect(screen.queryByText('Banana')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Vegetables' }));
    expect(screen.getByText('No produce matches your filters.')).toBeTruthy();
    fireEvent.change(search, { target: { value: '' } });
    expect(screen.getByText('Carrot')).toBeTruthy();
    expect(screen.queryByText('Apple')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Vegetables' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Fruit' }));
    expect(screen.getByText('Banana')).toBeTruthy();
    expect(screen.queryByText('Carrot')).toBeNull();
    fireEvent.change(search, { target: { value: 'an' } });
    expect(screen.getByText('2 of 6 items')).toBeTruthy();
});
