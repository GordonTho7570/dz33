import { useStore } from './App'; 

function App() {
  const { count, increment, decrement } = useStore();

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Счетчик: {count}</h1>
      
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button 
          onClick={decrement}
          disabled={count <= 0} 
       
        >
          -5
        </button>

        <button 
          onClick={increment}
          disabled={count >= 15} 
          
        >
          +5
        </button>
      </div>

   
    </div>
  );
}

export default App;