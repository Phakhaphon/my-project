import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tdsValues, setTdsValues] = useState({
    tds1: 'n/a',
    tds2: 'n/a',
    tds3: 'n/a',
    tds4: 'n/a',
    tds5: 'n/a',
    tds6: 'n/a'
  });

  useEffect(() => {
    const ws = new WebSocket('ws://119.59.102.108:1880/ws/tds');

    ws.onopen = () => console.log('Connected to Node-RED WebSocket');

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data); // แปลง JSON จาก Node-RED
        setTdsValues(prev => ({ ...prev, ...data }));
      } catch (e) {
        console.error('Invalid data from WebSocket', e);
      }
    };

    ws.onclose = () => console.log('WebSocket disconnected');
    ws.onerror = (err) => console.error('WebSocket error', err);

    return () => ws.close(); // ปิด connection เมื่อ component unmount
  }, []);

  return (
    <div className="App">
      <div className='mt-8 text-3xl font-bold'>TDS Monitor</div>
      {[1,2,3,4,5,6].map(i => (
        <div key={i} className='w-3/4 sm:w-3/4 m-auto mt-8'>
          <div className='p-3 bg-white rounded-2xl border'>
            <h1 className='text-xl font-semibold'>TDS_{i}</h1>
            <div className='flex justify-center space-x-4 mt-4'>
              <h1 className='text-4xl font-extrabold'>{tdsValues[`tds${i}`]}</h1>
              <h1 className='font-medium'>ppm</h1>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
