import React from 'react';

import './App.css';
import Button from './components/button';

function App() {
  return (
    <div className="App">
      <Button onClick={()=> alert('OK')} text={1000} />
    </div>
  );
}

export default App;
