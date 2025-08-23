import React from 'react';
import { CounterProvider } from './provider/Counter';

import './App.css';
import Button from './components/button';

function App() {
  return (
    <div className="App">
      <CounterProvider>
      <Button onClick={()=> alert('OK')} text={1000} />
        </CounterProvider>
    </div>
  );
}

export default App;
