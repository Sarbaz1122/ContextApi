import React from 'react';
import './App.css';
import Card from './components/Card';
// import ThemeContext from './components/contexts/theme';

function App() {
  return (
    <div>
      {/* <ThemeContext.Provider value={theme}>
        <MyComponent />
      </ThemeContext.Provider>  */}
      <Card />
      <h1 className="text-3xl font-bold underline">
        Hello, Tailwind CSS!
      </h1>
    </div>
  );
}

export default App;