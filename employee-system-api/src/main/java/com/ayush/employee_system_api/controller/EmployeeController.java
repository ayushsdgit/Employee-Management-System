package com.ayush.employee_system_api.controller;


import com.ayush.employee_system_api.model.Employee;
import com.ayush.employee_system_api.service.EmployeeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/")
public class EmployeeController {

    @Autowired
    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }
    @CrossOrigin(origins = "http://localhost:5173")
    @PostMapping("/employees")
    public Employee createEmployee(@RequestBody Employee employee){
      return  employeeService.createEmployee(employee);

    }


}
