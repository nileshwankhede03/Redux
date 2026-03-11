import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from './redux/slices/counterSlice';
import Navbar from './components/Navbar';

const App = () => {
  const num = useSelector((state) => state.counterstorewaliKey.kimmat); // read value
  const dispatch = useDispatch(); // use of reducers in components

  return (
    <div>
      <Navbar />
      <h1>{num}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increase
      </button>

      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        Decrease
      </button>
    </div>
  );
};

export default App;
