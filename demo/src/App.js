import './App.css';
import Fuc_JSX_VVD from './fuc_JSX_VVD';
import Classcpn_vuongvandinh from './classcpn_vuongvandinh';
function App() {
  return (
    <div className="App">
      <h1>Làm việc với các thành phần trong react js</h1>
      <Fuc_JSX_VVD />
      <Fuc_JSX_VVD fullName="Vương văn định" age="20"  />
      <hr/>
       <Classcpn_vuongvandinh/>
       <hr/>
       <Classcpn_vuongvandinh info ="Hoc react js "time="11"/> 
    </div>
  );
}

export default App;
