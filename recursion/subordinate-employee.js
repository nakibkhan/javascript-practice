/*You have a data structure of employee information, including the employee's unique ID, importance value, and direct subordinates' IDs.

You are given an array of employees employees where:

employees[i].id is the ID of the ith employee.
employees[i].importance is the importance value of the ith employee.
employees[i].subordinates is a list of the IDs of the direct subordinates of the ith employee.
Given an integer id that represents an employee's ID, return the total importance value of this employee and all their direct and indirect subordinates. */

// Employee class definition
class Employee {
    constructor(id, importance, subordinates) {
        this.id = id;
        this.importance = importance;
        this.subordinates = subordinates;
    }
}

// Function to get total importance
function getImportance(employees, id) {
    const empMap = new Map();
    
    // Create a map for quick access to employees by their ID
    for (const emp of employees) {
        empMap.set(emp.id, emp);
    }
    
    // Recursive function to calculate total importance
    function dfs(empId) {
        const employee = empMap.get(empId);
        let totalImportance = employee.importance;
        
        for (const subId of employee.subordinates) {
            totalImportance += dfs(subId);
        }
        
        return totalImportance;
    }
    
    return dfs(id);
}

// Example usage
const employees = [
    new Employee(1, 5, [2, 3]),
    new Employee(2, 3, []),
    new Employee(3, 4, [])
];

console.log(getImportance(employees, 1)); // Output: 12
console.log(getImportance(employees, 2)); // Output: 3
console.log(getImportance(employees, 3)); // Output: 4