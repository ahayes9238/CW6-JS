import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = { search: '', type: 'All' };
    }

    onSearch = event => {
        this.setState({ search: event.target.value });
    };

    onFilter = type => {
        this.setState({ type });
    };

    resetFilters = () => {
        this.setState({ search: '', type: 'All' });
    };

    filterItem = item => {
        const searchMatch = item.name.toLowerCase().includes(this.state.search.toLowerCase());
        const typeMatch = this.state.type === 'All' || item.type === this.state.type;
        // Keep only items that match both filters.
        return searchMatch && typeMatch;
    };

    render() {
        const items = this.props.items.filter(this.filterItem);
        return (
            <section className="panel-card market-card">
                <h2>Produce list</h2>
                <p>Find a fruit or vegetable by name and category.</p>
                <div className="filters">
                    <div className="search-field">
                        <label htmlFor="produce-search">Search produce</label>
                        <input id="produce-search" type="search" placeholder="Try Apple" value={this.state.search} onChange={this.onSearch} />
                    </div>
                    <div className="category-field">
                        <span className="field-label">Category</span>
                        <DropdownButton id="produce-filter" title={this.state.type === 'Vegetable' ? 'Vegetables' : this.state.type} onSelect={this.onFilter}>
                            <MenuItem eventKey="Fruit">Fruit</MenuItem>
                            <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                            <MenuItem eventKey="All">All</MenuItem>
                        </DropdownButton>
                    </div>
                    <button className="reset-filters" type="button" onClick={this.resetFilters}>Reset filters</button>
                </div>
                <p className="results" role="status">{items.length} of {this.props.items.length} items</p>
                {items.length === 0 ? <p className="empty">No produce matches your filters.</p> : <List items={items} />}
            </section>
        );
    }
}

export default FilteredList;
