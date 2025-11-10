import {  QueryClient, QueryClientProvider } from 'react-query';
import './App.css';
import AdviceGenerator from './COMPONENTS/ADVICE-GENERATOR/AdviceGenerator';

function App() {

let myQuery = new QueryClient()

  return <>
  
  <QueryClientProvider client={myQuery}>
      <AdviceGenerator/>
  </QueryClientProvider>
  
  
  </>
}

export default App;
