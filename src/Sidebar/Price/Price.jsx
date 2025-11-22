import { useContext } from 'react'
import Input from '../../components/Input'
import './Price.css'
import { FilterContext } from '../../context/FilterContext'
const Price = () => {
  const {handleRadioChange} = useContext(FilterContext)
  return (
    <div className='ml'>
      <h2 className="sidebar-title price-title">Price</h2>
      {/* <Input option='all' />
      <Input option='$0 - $50' />
      <Input option='$50 - $100' />
      <Input option='$100 - $150' />
      <Input option='over $150' /> */}

       <label className="sidebar-label-container">
        <input
          onChange={handleRadioChange}
          type="radio"
          value="all"
          name="test-2"
        />
        <span className="checkmark"></span>
        All
      </label>
      <Input 
        handleRadioChange={handleRadioChange}
        value='$0 - $50'
        title='$0 - $50'
        name='test-2' // Use the same name for all radio buttons in a group
      />
      <Input 
        handleRadioChange={handleRadioChange}
        value='$50 - $100'
        title='$50 - $100'
        name='test-2'
      />
      <Input 
        handleRadioChange={handleRadioChange}
        value='$100 - $150'
        title='$100 - $150'
        name='test-2'
      />
      <Input 
        handleRadioChange={handleRadioChange}
        value='over $150'
        title='Over $150'
        name='test-2'
      />
    </div>
  )
}

export default Price