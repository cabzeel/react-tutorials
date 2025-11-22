
const Button = ({handleBtnClick, value}) => {
  console.log(handleBtnClick)
  return (
    <button onClick={handleBtnClick} className='btn'>{value}</button>
  )
}

export default Button