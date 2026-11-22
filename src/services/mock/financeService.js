import { initialFinanceState, costCategories, paymentMethods } from '../../data/finance'

const copy = value => structuredClone(value)
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10) }
const idFor = (rows, prefix) => `${prefix}-${String(Math.max(0,...rows.map(row=>Number(row.id.split('-').at(-1))||0))+1).padStart(3,'0')}`
const amount = value => Math.round(Number(value)*100)/100
const required = (condition, message) => { if (!condition) throw new Error(message) }
export const createFinanceState = () => copy(initialFinanceState)
export const invoiceTotal = invoice => amount(Math.max(0, invoice.lines.reduce((sum,line)=>sum+Number(line.quantity)*Number(line.unitPrice),0)*(1+Number(invoice.tax||0)/100)-Number(invoice.discount||0)))
export const paidFor = (state, id) => amount(state.payments.filter(p=>p.invoiceId===id).reduce((sum,p)=>sum+p.amount,0))
export const expensePaid = (state,id) => amount(state.payments.filter(p=>p.expenseId===id).reduce((sum,p)=>sum+p.amount,0))
export const committedFor = (orders,projectId) => amount(orders.filter(o=>(!projectId||o.projectId===projectId)&&['Approved','Sent','Partially Received'].includes(o.status)).reduce((sum,o)=>sum+o.lines.reduce((s,l)=>s+Math.max(0,Number(l.quantity)-Number(l.receivedQuantity||0))*Number(l.unitPrice)*(1+Number(o.taxRate||0)/100),0),0))
export const invoiceStatus = (state, invoice) => {
  if (['Draft','Cancelled'].includes(invoice.status)) return invoice.status
  const paid=paidFor(state,invoice.id), total=invoiceTotal(invoice)
  if (paid>=total && total>0) return 'Paid'
  if (paid>0) return 'Partially Paid'
  if (invoice.dueDate<today() && ['Approved','Pending'].includes(invoice.status)) return 'Overdue'
  return invoice.status
}
const log = (state, text) => [{id:idFor(state.activity,'FA'),date:new Date().toISOString(),text},...state.activity]
export function saveBudget(state, values, projects) {
  required(projects.some(p=>p.id===values.projectId)&&values.title?.trim()&&Number(values.total)>0&&values.startDate&&values.endDate&&values.endDate>=values.startDate,'Complete the project, title, amount and valid dates.')
  const allocations=Object.fromEntries(costCategories.map(c=>[c,amount(values.allocations[c]||0)]))
  required(Object.values(allocations).every(n=>Number.isFinite(n)&&n>=0)&&Object.values(allocations).reduce((a,b)=>a+b,0)<=Number(values.total),'Category allocations must be non-negative and cannot exceed the total budget.')
  required(!state.budgets.some(b=>b.projectId===values.projectId&&b.id!==values.id),'Only one budget per project is supported.')
  const old=state.budgets.find(b=>b.id===values.id), id=old?.id||idFor(state.budgets,'BUD'), date=today()
  const record={...values,id,title:values.title.trim(),total:amount(values.total),allocations,createdAt:old?.createdAt||date,updatedAt:date,revisions:old?[{date,total:old.total,allocations:old.allocations},...old.revisions]:[]}
  return {...state,budgets:old?state.budgets.map(b=>b.id===id?record:b):[record,...state.budgets],activity:log(state,`${id} ${old?'updated':'created'}`)}
}
export function saveExpense(state, values, projects) {
  const old=state.expenses.find(e=>e.id===values.id)
  required(projects.some(p=>p.id===values.projectId)&&values.title?.trim()&&costCategories.includes(values.category)&&Number(values.amount)>0&&values.date&&values.vendor?.trim()&&paymentMethods.includes(values.method),'Complete the project, title, category, positive amount, date, recipient and payment method.')
  required(!old||['Draft','Rejected'].includes(old.status),'Only draft or rejected expenses can be edited.')
  const id=old?.id||idFor(state.expenses,'EXP'), record={...values,id,amount:amount(values.amount),status:old?.status||'Draft'}
  return {...state,expenses:old?state.expenses.map(e=>e.id===id?record:e):[record,...state.expenses],activity:log(state,`${id} ${old?'updated':'created'}`)}
}
export function expenseAction(state,id,next) {
  const old=state.expenses.find(e=>e.id===id), allowed={Draft:['Pending Approval','Delete'],Rejected:['Pending Approval'], 'Pending Approval':['Approved','Rejected'],Approved:[]}
  required(old&&allowed[old.status]?.includes(next),'This expense transition is not available.')
  return {...state,expenses:next==='Delete'?state.expenses.filter(e=>e.id!==id):state.expenses.map(e=>e.id===id?{...e,status:next}:e),activity:log(state,`${id} ${next.toLowerCase()}`)}
}
export function saveInvoice(state,values,projects) {
  const old=state.invoices.find(i=>i.id===values.id)
  required(!old||old.status==='Draft','Only draft invoices can be edited.')
  required(projects.some(p=>p.id===values.projectId)&&['Client','Contractor','Supplier'].includes(values.type)&&values.party?.trim()&&values.issueDate&&values.dueDate>=values.issueDate&&values.lines?.length&&values.lines.every(l=>l.description?.trim()&&Number(l.quantity)>0&&Number(l.unitPrice)>0),'Complete the invoice details, valid dates and positive line items.')
  required(Number(values.tax)>=0&&Number(values.tax)<=100&&Number(values.discount)>=0,'Enter a valid tax rate and discount.')
  const id=old?.id||idFor(state.invoices,'INV'), record={...values,id,tax:Number(values.tax),discount:amount(values.discount),status:old?.status||'Draft',lines:values.lines.map(l=>({...l,quantity:Number(l.quantity),unitPrice:amount(l.unitPrice)}))}
  required(invoiceTotal(record)>0&&Number(values.discount)<=record.lines.reduce((s,l)=>s+l.quantity*l.unitPrice,0)*(1+record.tax/100),'Invoice total must be positive.')
  return {...state,invoices:old?state.invoices.map(i=>i.id===id?record:i):[record,...state.invoices],activity:log(state,`${id} ${old?'updated':'created'}`)}
}
export function invoiceAction(state,id,next) {
  const old=state.invoices.find(i=>i.id===id), allowed={Draft:['Pending','Cancelled'],Pending:['Approved','Cancelled'],Approved:['Cancelled']}
  required(old&&allowed[old.status]?.includes(next)&&!(next==='Cancelled'&&paidFor(state,id)>0),'This invoice transition is not available.')
  return {...state,invoices:state.invoices.map(i=>i.id===id?{...i,status:next}:i),activity:log(state,`${id} ${next.toLowerCase()}`)}
}
export function addPayment(state,values) {
  const invoice=state.invoices.find(i=>i.id===values.invoiceId), expense=state.expenses.find(e=>e.id===values.expenseId)
  required(Boolean(invoice)!==Boolean(expense),'Choose one invoice or one approved expense.')
  required(values.date&&paymentMethods.includes(values.method)&&values.reference?.trim()&&Number.isFinite(Number(values.amount))&&amount(values.amount)>0,'Complete the date, method, reference and positive amount.')
  const outstanding=invoice?amount(invoiceTotal(invoice)-paidFor(state,invoice.id)):amount((expense?.amount||0)-expensePaid(state,expense?.id))
  required(invoice?invoice.status==='Approved':['Approved','Partially Paid'].includes(expense?.status),'Only approved records can be paid.')
  required(Number(values.amount)<=outstanding,'Payment cannot exceed the outstanding amount.')
  const payment={id:idFor(state.payments,'PAY'),projectId:(invoice||expense).projectId,direction:invoice?.type==='Client'?'Incoming':'Outgoing',...values,amount:amount(values.amount)}
  return {...state,payments:[payment,...state.payments],expenses:expense?state.expenses.map(e=>e.id===expense.id?{...e,status:amount(Number(values.amount)+expensePaid(state,e.id))>=e.amount?'Paid':'Partially Paid'}:e):state.expenses,activity:log(state,`${payment.id} recorded for ${invoice?.id||expense.id}`)}
}
export function projectTotals(state,projectId) {
  const budgets=state.budgets.filter(b=>!projectId||b.projectId===projectId), expenses=state.expenses.filter(e=>(!projectId||e.projectId===projectId)&&['Approved','Partially Paid','Paid'].includes(e.status))
  const budget=budgets.reduce((s,b)=>s+b.total,0), actual=expenses.reduce((s,e)=>s+e.amount,0)
  return {budget,actual,remaining:budget-actual,utilisation:budget?actual/budget*100:0}
}
