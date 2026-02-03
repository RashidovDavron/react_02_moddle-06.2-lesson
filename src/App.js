import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import RoutesWrapper from './RoutesWrapper';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <RoutesWrapper />
      </Router>
    </Provider>
  );
}

export default App;
