
class Employee {
    constructor(id, name, position, salary) {
        this.id = id;
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
 
    toFileContent() {
        return (
            `מספר עובד: ${this.id}\n` +
            `שם: ${this.name}\n` +
            `תפקיד: ${this.position}\n` +
            `שכר: ${this.salary}\n`
        );
    }
}
 
module.exports = Employee;
 
