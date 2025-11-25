
const Button = ({handleBtnClick, value, title}) => {
  return (
    <button onClick={() =>handleBtnClick()} className='btn' value={value}>{title}</button>
  )
}

export default Button