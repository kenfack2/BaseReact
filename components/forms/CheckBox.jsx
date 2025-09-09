import 'bootstrap/dist/css/bootstrap.min.css';

export function CheckBox({checked,onChange,label,id}){
  return <div className='form-check'>
  <input id={id} type="checkbox" className="form-check-input"
  onChange={(e)=>onChange(e.target.checked)}
  checked ={checked}/>
  <label htmlFor={id} className="form-check-label">{label}</label>
</div>
}