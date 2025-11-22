import { useContext } from 'react';
import Input from '../../components/Input';
import './Colors.css';
import { FilterContext } from '../../context/FilterContext';

const Colors = () => {
  const { handleRadioChange } = useContext(FilterContext);
  return (
    <div style={{marginBottom: '30px'}}>
      <h2 className="sidebar-title color-title">Color</h2>

       <label className="sidebar-label-container">
        <input
          onChange={handleRadioChange}
          type="radio"
          value="all"
          name="test-3"
        />
        <span className="checkmark all"></span>
        All
      </label>
      <Input
        handleRadioChange={handleRadioChange}
        name="test-3"
        value="black"
        title="black"
        color="black"
      />
      <label className="sidebar-label-container">
        <input
          onChange={handleRadioChange}
          type="radio"
          value="white"
          name="test-3"
        />
        <span
          className="checkmark"
          style={{ background: 'white', border: '2px solid black' }}
        ></span>
        White
      </label>
      <Input
        handleRadioChange={handleRadioChange}
        name="test-3"
        value="red"
        title="red"
        color="red"
      />
      <Input
        handleRadioChange={handleRadioChange}
        name="test-3"
        value="blue"
        title="blue"
        color="blue"
      />
      <Input
        handleRadioChange={handleRadioChange}
        name="test-3"
        value="green"
        title="green"
        color="green"
      />
    </div>
  );
};

export default Colors;
