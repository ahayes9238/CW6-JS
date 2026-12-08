import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';

// Produce data follows the CW-06 Learning Hub example.
const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Spinach', type: 'Vegetable' }
];

class App extends Component {
    render() {
        return (
            <main className="market-app">
                <header className="hero">
                    <p className="eyebrow">CW-06 / React fundamentals</p>
                    <HelloWorld />
                    <p>Fresh Market — a small React produce catalog.</p>
                </header>
                <div className="workspace">
                    <Counter />
                    <FilteredList items={produce} />
                </div>
                <footer>Fresh Market · Web Programming</footer>
            </main>
        );
    }
}

export default App;
