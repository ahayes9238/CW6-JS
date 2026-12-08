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


test('filters commute and reset restores the original order', () => {
    render(<App />);
    const search = screen.getByLabelText('Search produce');
    const names = () => screen.queryAllByRole('listitem').map(item => item.textContent);
    const original = names();
    const enter = value => fireEvent.change(search, { target: { value } });
    const select = (current, next) => {
        fireEvent.click(screen.getByRole('button', { name: current }));
        fireEvent.click(screen.getByRole('menuitem', { name: next }));
    };
    const reset = () => {
        fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
        expect(search.value).toBe('');
        expect(screen.getByRole('button', { name: 'All' })).toBeTruthy();
        expect(names()).toEqual(original);
    };
    for (const category of ['Fruit', 'Vegetables']) {
        enter('app');
        select('All', category);
        expect(search.value).toBe('app');
        const searchFirst = names();
        expect(searchFirst).toHaveLength(category === 'Fruit' ? 1 : 0);
        reset();
        select('All', category);
        enter('app');
        expect(names()).toEqual(searchFirst);
        reset();
    }
});
