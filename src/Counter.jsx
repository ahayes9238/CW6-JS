import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 5 };
    }

    incrementCount = () => {
        // Use the previous count to avoid stale updates.
        this.setState(prevState => ({ count: prevState.count + 1 }));
    };

    render() {
        return (
            <section className="panel-card counter-card">
                <h2>Counter</h2>
                <p>Click to increase the count by one.</p>
                <output className="count" aria-live="polite">{this.state.count}</output>
                <button className="action" type="button" onClick={this.incrementCount}>Increment</button>
            </section>
        );
    }
}

export default Counter;
