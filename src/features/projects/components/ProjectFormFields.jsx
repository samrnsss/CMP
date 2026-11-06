import { projectManagers, projectTypes, siteEngineers } from '../../../data/projects'
import { projectStatuses } from '../../../services/mock/projectsService'

function Field({ id, label, value, onChange, error, type = 'text', options, fullWidth = false, min, step, placeholder }) {
  const common = { id, name: id, value, onChange: event => onChange(id, event.target.value), 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined }
  return <div className={`project-form-field${fullWidth ? ' full-width' : ''}`}><label htmlFor={id}>{label}<span aria-hidden="true">*</span></label>{options ? <select {...common} required><option value="">Select {label.toLowerCase()}</option>{options.map(option => <option key={option.value ?? option} value={option.value ?? option}>{option.label ?? option}</option>)}</select> : type === 'textarea' ? <textarea {...common} rows="4" placeholder={placeholder} required/> : <input {...common} type={type} min={min} step={step} placeholder={placeholder} required/>}{error && <small id={`${id}-error`} className="field-error">{error}</small>}</div>
}

export default function ProjectFormFields({ values, errors, onChange, isEditing }) {
  const fields = (items) => items.map(item => <Field key={item.id} {...item} value={values[item.id] ?? ''} error={errors[item.id]} onChange={onChange}/> )
  return <>
    <section className="project-form-section"><div className="form-section-heading"><span>01</span><div><h2>Project Information</h2><p>Identify the project, client and site location.</p></div></div><div className="project-form-grid">{fields([
      { id:'name', label:'Project Name', placeholder:'e.g. Harbour View Residences' },
      { id:'type', label:'Project Type', options:projectTypes },
      { id:'description', label:'Project Description', type:'textarea', placeholder:'Summarise the scope and intended outcome.', fullWidth:true },
      { id:'location', label:'Project Location', placeholder:'City, state or site address' },
      { id:'client', label:'Client Name', placeholder:'Client or contracting organisation' },
      ...(isEditing ? [{ id:'status', label:'Project Status', options:projectStatuses }] : []),
    ])}</div></section>
    <section className="project-form-section"><div className="form-section-heading"><span>02</span><div><h2>Project Team</h2><p>Assign project leadership and site engineering.</p></div></div><div className="project-form-grid">{fields([
      { id:'manager', label:'Project Manager', options:projectManagers },
      { id:'siteEngineer', label:'Site Engineer', options:siteEngineers },
    ])}</div></section>
    <section className="project-form-section"><div className="form-section-heading"><span>03</span><div><h2>Project Timeline</h2><p>Set the planned project start and completion dates.</p></div></div><div className="project-form-grid">{fields([
      { id:'startDate', label:'Start Date', type:'date' },
      { id:'expectedCompletion', label:'Expected Completion Date', type:'date' },
    ])}</div></section>
    <section className="project-form-section"><div className="form-section-heading"><span>04</span><div><h2>Financial Information</h2><p>Set the approved estimate and reporting currency.</p></div></div><div className="project-form-grid">{fields([
      { id:'budget', label:'Estimated Budget', type:'number', min:'1', step:'1000', placeholder:'Enter total project budget' },
      { id:'currency', label:'Currency', options:[{ value:'INR', label:'INR · Indian Rupee (₹)' }, { value:'USD', label:'USD · US Dollar ($)' }, { value:'EUR', label:'EUR · Euro (€)' }] },
    ])}</div></section>
  </>
}
