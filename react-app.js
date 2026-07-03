import React, { Component } from 'react';
class Counter extends Component {
constructor(props) {
super(props);
this.state = { count: 0 };
}
incrementCounter = () => {
this.setState(prev => ({ count: prev.count + 1 }));
};
render() {
return (
<div className="counter-container">
<div className="counter-box">
<h1>Counter: {this.state.count}</h1>
<button className="counter-button" onClick={this.incrementCounter}>
Increase Counter
</button>
</div>
</div>
);
}
}
export default Counter;

