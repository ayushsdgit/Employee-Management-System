
import React from 'react'
import EmployeeService from '../services/Employeeservice.jsx';

const AddEmployee = () => {

  const [employee, setEmployee] = React.useState({
    firstName: "",
    lastName: "",
    emailId: ""
  });

  const handleChange = (e) => {
    const value = e.target.value;
    setEmployee({ ...employee, [e.target.name]: value });
  };

  const saveEmployee = (e) => {
    e.preventDefault();
    // Logic to save employee data
    console.log('Employee saved:', employee);
    EmployeeService.saveEmployee(employee).then(response => {
      console.log('Employee saved successfully:', response.data);
    }).catch(error => {
      console.log(error);
    });
  };

  return (


    <div class  ='flex items-center justify-center  bg-gray-100'> 
         <div className=' flex  max-w-2xs  shadow border-b'>
                <div className='px-2 py-4'>
                     <div className='font-thin text-2xl tracking-wider'><h1> Add New Employee</h1>
                    </div>  
                    <div className='justify-center mt-4'>
                        
                            <div className='mb-4'>
                                <label className='block text-gray-700'>Name</label>
                                <input type='text' 
                                name = "firstName" 
                                 value = {employee.firstName}
                                 onChange = {(e) => handleChange(e)}
                                 className='mt-1 block w-full border border-gray-300 rounded-md p-2' />
                            </div>

                            <div className='mb-4'>
                                <label className='block text-gray-700'>Last name</label>
                                <input type='text' 
                                name = "lastName" 
                                value = {employee.lastName}
                                onChange = {(e) => handleChange(e)}
                                 className='mt-1 block w-full border border-gray-300 rounded-md p-2' />
                            </div>

                            <div className='mb-4'>
                                <label className='block text-gray-700'>Email</label>
                                <input type='email' 
                                name = "emailId"
                                 value = {employee.emailId}
                                onChange = {(e) => handleChange(e)}
                                
                                 className='mt-1 block w-full border border-gray-300 rounded-md p-2' />
                            </div>

                            <button  
                            onClick={saveEmployee} 
                            className='bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-800 ho'>ADD </button>
                            <button
                            className='ml-4 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-800'>CLEAR</button>

                    </div>
                </div>
        </div>
        
    </div>
   
  )
}

export default AddEmployee

