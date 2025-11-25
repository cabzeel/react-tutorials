import { useContext } from 'react'
import Input from '../../components/Input'
import './Price.css'
import { FilterContext } from '../../context/FilterContext'
const Price = () => {
  const {handleRadioChange, result} = useContext(FilterContext)
  return (
    <div className='ml'>
      <h2 className="sidebar-title price-title">Price</h2>
      <label className="sidebar-label-container">
        <input
          onChange={handleRadioChange}
          type="radio"
          value=""
          name="test-2"
        />
        <span className="checkmark"></span>
        All
      </label>
      <Input 
        handleRadioChange={handleRadioChange}
        value={50}
        title='$0 - $50'
        name='test-2' 
      />
      <Input 
        handleRadioChange={handleRadioChange}
        value='100'
        title='$50 - $100'
        name='test-2'
      />
      <Input 
        handleRadioChange={handleRadioChange}
        value='150'
        title='$100 - $150'
        name='test-2'
      />
      <Input 
        handleRadioChange={handleRadioChange}
        value='200'
        title='Over $150'
        name='test-2'
      />
    </div>
  )
}

export default Price