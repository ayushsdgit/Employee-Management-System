package com.ayush.employee_system_api.service;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import com.ayush.employee_system_api.entity.EmployeeEntity;
import com.ayush.employee_system_api.model.Employee;
import com.ayush.employee_system_api.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService{

    private EmployeeRepository employeeRepository;


    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }


    @Override
    public Employee createEmployee(Employee employee) {

        EmployeeEntity employeeEntity = new EmployeeEntity();
        BeanUtils.copyProperties(employee, employeeEntity);
        employeeRepository.save(employeeEntity);
        return employee;
    }
}
