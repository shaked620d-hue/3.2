const fs = require('fs');
const fsPromises = require('fs/promises');
const path = require('path');
const Employee = require('./Employee');
 
const dataDir = path.join(__dirname, 'employees-data');
 

const emp1 = new Employee(1, 'Dana', 'Developer', 12000);
const emp2 = new Employee(2, 'Yossi', 'Manager', 18000);
const emp3 = new Employee(3, 'Noa', 'Designer', 11000);


if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
    console.log('התיקייה employees-data נוצרה.');
}
 

 

let finishedCount = 0;
function onEmployeeSaved() {
    finishedCount++;
    if (finishedCount === 3) {
        listSavedFiles();
    }
}
 
// --- עובד 1: שמירה סינכרונית ---
const file1 = path.join(dataDir, `${emp1.name}.txt`);
fs.writeFileSync(file1, emp1.toFileContent());
console.log(`עובד 1 (${emp1.name}) נשמר בצורה סינכרונית.`);
onEmployeeSaved();
 

const file2 = path.join(dataDir, `${emp2.name}.txt`);
fs.writeFile(file2, emp2.toFileContent(), (err) => {
    if (err) {
        console.error(`שגיאה בשמירת עובד 2:`, err);
        return;
    }
    console.log(`עובד 2 (${emp2.name}) נשמר בצורה אסינכרונית (callback).`);
 
    //שלב 5
    const reviewText = `\nהערכה: עובד מצטיין\nציון: 9\n`;
    fs.appendFile(file2, reviewText, (appendErr) => {
        if (appendErr) {
            console.error(`שגיאה בהוספת ההערכה לעובד 2:`, appendErr);
        } else {
            console.log(`הערכה נוספה בהצלחה לקובץ של ${emp2.name}.`);
        }
        onEmployeeSaved();
    });
});
 

const file3 = path.join(dataDir, `${emp3.name}.txt`);
fsPromises.writeFile(file3, emp3.toFileContent())
    .then(() => {
        console.log(`עובד 3 (${emp3.name}) נשמר בצורה אסינכרונית (promise).`);
        onEmployeeSaved();
    })
    .catch((err) => {
        console.error(`שגיאה בשמירת עובד 3:`, err);
    });
 
//  הצגת שמות כל הקבצים בתיקייה
function listSavedFiles() {
    const files = fs.readdirSync(dataDir);
    console.log('\nהקבצים הקיימים בתיקיית employees-data:');
    files.forEach((f) => console.log(' - ' + f));
    console.log(`סה"כ קבצים: ${files.length} `);
}