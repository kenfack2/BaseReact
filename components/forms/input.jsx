/**
 *
 * @param {string} placeholder
 * @param {string} value
 * @param {(s)=>{void}} onChange
 * @returns
 */

import 'bootstrap/dist/css/bootstrap.min.css'

function Nav({placeholder,value,onChange}){
  return <input type="text" className="form-control-input"
  value={value}
  placeholder={placeholder}
  onChange={(e)=>onChange(e.target.value)}/>
}

export default Nav