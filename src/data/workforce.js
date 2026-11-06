import { initialProjects } from './projects'

export const workforceCategories = ['Civil Engineers','Site Engineers','Project Managers','Site Supervisors','Electricians','Plumbers','Masons','Carpenters','Welders','Equipment Operators','General Labourers']
export const workerTypes = ['Permanent','Contract','Temporary']
export const employmentStatuses = ['Active','Inactive']
export const attendanceStatuses = ['Present','Absent','Late','Half Day','On Leave']
export const leaveTypes = ['Casual Leave','Sick Leave','Emergency Leave','Unpaid Leave']

const projectById = Object.fromEntries(initialProjects.map(project=>[project.id,project]))

const workerRecords = [
  ['W-001','Aarav Mehta','+91 98201 41001','aarav.mehta@nirmaantech.in','Project Managers','Project Management','Permanent','NT-001','2020-04-13',14,'Mumbai','Male',['Project planning','Cost control','Client coordination']],
  ['W-002','Neha Kulkarni','+91 98201 41002','neha.kulkarni@nirmaantech.in','Site Engineers','Structural Engineering','Permanent','NT-001','2021-02-08',9,'Mumbai','Female',['Quality inspection','RCC works','Site reporting']],
  ['W-003','Ravi Pawar','+91 98201 41003','ravi.pawar@nirmaantech.in','Site Supervisors','Civil Works','Contract','NT-001','2022-08-17',12,'Mumbai','Male',['Crew supervision','Formwork','Safety checks']],
  ['W-004','Suresh Jadhav','+91 98201 41004','suresh.jadhav@nirmaantech.in','Masons','Masonry','Contract','NT-001','2023-01-10',11,'Mumbai','Male',['Blockwork','Brick masonry','Plastering']],
  ['W-005','Manoj Shinde','+91 98201 41005','manoj.shinde@nirmaantech.in','Carpenters','Formwork Carpentry','Contract','NT-001','2023-06-19',8,'Mumbai','Male',['Formwork','Shuttering','Scaffolding']],
  ['W-006','Prakash Yadav','+91 98201 41006','prakash.yadav@nirmaantech.in','Equipment Operators','Crane Operator','Permanent','NT-001','2021-11-01',10,'Mumbai','Male',['Tower crane','Rigging','Daily equipment checks']],
  ['W-007','Priya Nair','+91 98201 41007','priya.nair@nirmaantech.in','Project Managers','Project Management','Permanent','NT-002','2019-07-22',15,'Pune','Female',['Commercial delivery','Procurement','Risk management']],
  ['W-008','Vikram Joshi','+91 98201 41008','vikram.joshi@nirmaantech.in','Site Engineers','Geotechnical Engineering','Permanent','NT-002','2020-10-05',11,'Pune','Male',['Piling','Survey coordination','Quality control']],
  ['W-009','Arjun Patil','+91 98201 41009','arjun.patil@nirmaantech.in','Equipment Operators','Excavator Operator','Contract','NT-002','2022-03-14',9,'Pune','Male',['Hydraulic excavator','Earthworks','Plant safety']],
  ['W-010','Sunil Bhosale','+91 98201 41010','sunil.bhosale@nirmaantech.in','Welders','Structural Welder','Contract','NT-002','2021-05-24',13,'Pune','Male',['MIG welding','Structural steel','Hot-work safety']],
  ['W-011','Kabir Joshi','+91 98201 41011','kabir.joshi@nirmaantech.in','Electricians','Electrical Installation','Contract','NT-002','2024-02-12',6,'Pune','Male',['Cable containment','Panel wiring','Testing']],
  ['W-012','Ananya Rao','+91 98201 41012','ananya.rao@nirmaantech.in','Site Supervisors','Site Supervision','Permanent','NT-002','2022-07-04',8,'Pune','Female',['Daily coordination','Method statements','Safety audits']],
  ['W-013','Rohan Iyer','+91 98201 41013','rohan.iyer@nirmaantech.in','Project Managers','Project Management','Permanent','NT-003','2018-09-10',17,'Navi Mumbai','Male',['Residential delivery','Handover','Subcontractor management']],
  ['W-014','Sana Khan','+91 98201 41014','sana.khan@nirmaantech.in','Site Engineers','Quality Engineering','Permanent','NT-003','2021-01-18',10,'Navi Mumbai','Female',['Snagging','MEP coordination','Inspection records']],
  ['W-015','Meera Desai','+91 98201 41015','meera.desai@nirmaantech.in','Plumbers','Plumbing Installation','Contract','NT-003','2023-04-03',7,'Navi Mumbai','Female',['Water supply','Pressure testing','Sanitary installation']],
  ['W-016','Rahul Pawar','+91 98201 41016','rahul.pawar@nirmaantech.in','Electricians','Electrical Installation','Contract','NT-003','2022-12-12',8,'Navi Mumbai','Male',['Conduit installation','Lighting circuits','Testing']],
  ['W-017','Kavita Rao','+91 98201 41017','kavita.rao@nirmaantech.in','Carpenters','Finish Carpentry','Temporary','NT-003','2024-05-06',5,'Navi Mumbai','Female',['Door installation','Cabinet fitting','Finishing']],
  ['W-018','Deepak More','+91 98201 41018','deepak.more@nirmaantech.in','General Labourers','General Construction Labour','Contract','NT-003','2023-08-21',6,'Navi Mumbai','Male',['Material handling','Site housekeeping','Concrete works']],
  ['W-019','Ishita Sharma','+91 98201 41019','ishita.sharma@nirmaantech.in','Civil Engineers','Planning Engineer','Permanent',null,'2022-06-13',8,'Mumbai','Female',['Primavera P6','Look-ahead planning','Progress measurement']],
  ['W-020','Nitin Chavan','+91 98201 41020','nitin.chavan@nirmaantech.in','General Labourers','General Construction Labour','Temporary',null,'2025-01-15',3,'Pune','Male',['Material handling','Concrete support','Site housekeeping']],
]

export const initialWorkers = workerRecords.map(([id,name,phone,email,category,trade,type,assignedProjectId,joiningDate,experienceYears,workLocation,gender,skills],index)=>({
  id,name,phone,email,category,trade,type,skills,experienceYears,assignedProjectId,
  projectName:projectById[assignedProjectId]?.name||'',
  reportingManager:assignedProjectId?projectById[assignedProjectId].manager:'Ananya Rao',
  designation:trade,employmentStatus:'Active',joiningDate,
  dateOfBirth:`${1983+index%14}-${String(1+index%12).padStart(2,'0')}-${String(3+(index*3)%25).padStart(2,'0')}`,
  gender, address:`${18+index} ${index%2?'Lake View Road':'Station Road'}, ${workLocation}, Maharashtra`,workLocation,
  emergencyContact:{name:index%2?'Ramesh Mehta':'Sunita Pawar',phone:`+91 98202 ${String(52000+index).slice(-5)}`},
  certifications:index%3===0?['First Aid at Work','Site Safety Induction']:index%3===1?['Work at Height','PPE & Safety']:['Construction Safety Induction'],
  notes:'Inducted for current project safety and quality procedures.',shiftId:index<3?'SFT-001':index<6?'SFT-004':index<9?'SFT-002':index<12?'SFT-002':index<15?'SFT-003':null,
}))

export const allocationTargets = { 'NT-001':7, 'NT-002':7, 'NT-003':6 }

export const initialShifts = [
  { id:'SFT-001',name:'Morning Shift',kind:'Morning Shift',projectId:'NT-001',startTime:'06:00',endTime:'14:00',breakMinutes:45,workerIds:['W-001','W-002','W-003'],days:['Mon','Tue','Wed','Thu','Fri','Sat'] },
  { id:'SFT-002',name:'General Shift',kind:'General Shift',projectId:'NT-002',startTime:'08:00',endTime:'17:00',breakMinutes:60,workerIds:['W-007','W-008','W-009','W-010','W-011','W-012'],days:['Mon','Tue','Wed','Thu','Fri','Sat'] },
  { id:'SFT-003',name:'Night Shift',kind:'Night Shift',projectId:'NT-003',startTime:'22:00',endTime:'06:00',breakMinutes:45,workerIds:['W-013','W-014','W-015'],days:['Mon','Tue','Wed','Thu','Fri'] },
  { id:'SFT-004',name:'Finishing Shift',kind:'Custom Shift',projectId:'NT-001',startTime:'14:00',endTime:'22:00',breakMinutes:30,workerIds:['W-004','W-005','W-006'],days:['Mon','Tue','Wed','Thu','Fri','Sat'] },
]

const attendanceToday = ['Present','Present','Present','Present','Late','Present','Absent','Present','Half Day','Present','On Leave','Present','Absent','Present','Present','Present','Present','Present','Present','Present']
const dayBefore = date => { const value=new Date(`${date}T12:00:00`);value.setDate(value.getDate()-1);return `${value.getFullYear()}-${String(value.getMonth()+1).padStart(2,'0')}-${String(value.getDate()).padStart(2,'0')}` }

export const initialAttendance = Array.from({length:7},(_,offset)=>{
  const date=Array.from({length:offset}).reduce(current=>dayBefore(current),'2026-11-06')
  return initialWorkers.map((worker,index)=>{
    let status
    if(offset===0)status=attendanceToday[index]
    else if(worker.id==='W-011'&&date>='2026-11-05'&&date<='2026-11-07')status='On Leave'
    else if((index+offset*3)%17===0)status='Absent'
    else if((index+offset)%13===0)status='Late'
    else if((index+offset*2)%19===0)status='Half Day'
    else status='Present'
    return { id:`AT-${date}-${worker.id}`,workerId:worker.id,date,status,checkIn:status==='Present'?'07:54':status==='Late'?'08:28':status==='Half Day'?'08:03':'',checkOut:status==='Present'?'17:12':status==='Late'?'17:20':status==='Half Day'?'13:00':'',notes:status==='On Leave'?'Approved sick leave':'' }
  })
}).flat()

export const initialLeaveRequests = [
  { id:'LV-001',workerId:'W-011',type:'Sick Leave',startDate:'2026-11-05',endDate:'2026-11-07',reason:'Recovery after a minor medical procedure.',status:'Approved',requestedAt:'2026-11-04T09:15:00',reviewedBy:'Priya Nair' },
  { id:'LV-002',workerId:'W-019',type:'Casual Leave',startDate:'2026-11-16',endDate:'2026-11-18',reason:'Family commitment.',status:'Approved',requestedAt:'2026-11-03T11:20:00',reviewedBy:'Ananya Rao' },
  { id:'LV-003',workerId:'W-008',type:'Emergency Leave',startDate:'2026-11-09',endDate:'2026-11-10',reason:'Urgent family matter.',status:'Pending',requestedAt:'2026-11-05T16:40:00',reviewedBy:'' },
  { id:'LV-004',workerId:'W-005',type:'Unpaid Leave',startDate:'2026-10-27',endDate:'2026-10-28',reason:'Personal leave request.',status:'Rejected',requestedAt:'2026-10-24T13:00:00',reviewedBy:'Aarav Mehta' },
]

export const initialWorkforceActivities = [
  { id:'WA-001',date:'2026-11-06T08:50:00',workerId:'W-002',text:'Attendance recorded for the morning shift.',projectId:'NT-001' },
  { id:'WA-002',date:'2026-11-06T08:35:00',workerId:'W-008',text:'Site inspection crew assigned to the pile cap workfront.',projectId:'NT-002' },
  { id:'WA-003',date:'2026-11-05T16:40:00',workerId:'W-008',text:'Emergency leave request submitted for review.',projectId:'NT-002' },
  { id:'WA-004',date:'2026-11-05T14:20:00',workerId:'W-014',text:'Quality inspection certification renewed.',projectId:'NT-003' },
]
