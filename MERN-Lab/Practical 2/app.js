// Import built-in modules
const fs = require('fs');
const path = require('path');
const os = require('os');
const EventEmitter = require('events');

// 1. File Handling using 'fs' module
const filepath = path.join(__dirname, 'student.txt');

fs.writeFileSync(filepath, 'Welcome to Node.js Fundamentals!');

console.log('File created Successfully.');

const data = fs.readFileSync(filepath, 'utf-8');
console.log('File Content', data);

fs.appendFileSync(filepath, '\nLearning Built-in Modules.');
console.log('Data appended Successfully.');

// 2. 'Path' module
console.log('\n----Path Module-----');

console.log('File Name : ', path.basename(filepath));
console.log('Directory Name : ', path.dirname(filepath));
console.log('File Extension : ', path.extname(filepath));
console.log('Absolute Path : ', path.resolve(filepath));

// 3. 'os' module
console.log('\n---System Information---');

console.log('Platform : ', os.platform());
console.log('Architecture : ', os.arch());
console.log('Hostname : ', os.hostname());
console.log('Total Memory : ', os.totalmem());
console.log('Free Memory : ', os.freemem());
console.log('System Uptime : ', os.uptime());

// 4. Events Module 
console.log('\n---Event Handling---');

const eventEmitter = new EventEmitter();

// Register event Listener
eventEmitter.on('studentAdded', (name) => {
    console.log(`Student Added Successfully :  ${name}`);
});

// Emit custom event
eventEmitter.emit('studentAdded', 'Soham');

// Register Another Event
eventEmitter.on('fileCreated', () => {
    console.log('File Creation Event triggered!');
});

eventEmitter.emit('fileCreated');

// 5. Check file existence
if(fs.existsSync(filepath)) {
    console.log('\nStudent File exists...')
}
