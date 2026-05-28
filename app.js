// Import Express framework
const express = require('express');

// Import body-parser to read form data
const bodyParser = require('body-parser');

// Create Express application
const app = express();

// Middleware to read form data
app.use(bodyParser.urlencoded({ extended: true }));

// Set server port
const port = 3000;

// Set EJS as the template engine
app.set('view engine', 'ejs');

// In-memory array for assignments (with new fields)
let Assignments = [
    { 
        id: 1, 
        name: 'Software Application Development', 
        course: 'C237',
        dueDate: '2026-06-25', 
        hours: 5,
        priority: 'High'
    },
    { 
        id: 2, 
        name: 'AI Essentials and Innovation', 
        course: 'AI101',
        dueDate: '2026-06-26', 
        hours: 3,
        priority: 'Medium'
    },
    { 
        id: 3, 
        name: 'Data Analysis with GenAI', 
        course: 'DA201',
        dueDate: '2026-06-28', 
        hours: 4,
        priority: 'Low'
    }
];

// ========== ROUTES ==========

// Home page - Show all assignments
app.get('/', function(req, res) {
    res.render('index', { Assignments });
});

// View all assignments page
app.get('/assignments', function(req, res) {
    res.render('assignments', { Assignments });
});

// Show Add Assignment form
app.get('/add', function(req, res) {
    res.render('addAssignment');
});

// Add new assignment (POST)
app.post('/Assignments', function(req, res) {
    // Get data from form
    const { name, course, dueDate, hours, priority } = req.body;
    
    // Create new ID (last ID + 1)
    const newId = Assignments.length > 0 ? Assignments[Assignments.length - 1].id + 1 : 1;
    
    // Create new assignment object
    const newAssignment = { 
        id: newId, 
        name: name, 
        course: course || '',
        dueDate: dueDate, 
        hours: hours || 0,
        priority: priority || 'Medium'
    };
    
    // Add to array
    Assignments.push(newAssignment);
    
    // Go back to home page
    res.redirect('/');
});

// View single assignment details
app.get('/Assignments/:id', function(req, res) {
    const assignmentId = parseInt(req.params.id);
    const assignment = Assignments.find(a => a.id === assignmentId);
    
    if (assignment) {
        res.render('AssignmentInfo', { assignment });
    } else {
        res.status(404).send('Assignment not found');
    }
});

// Show Edit form (pre-filled with current data)
app.get('/Assignments/:id/update', function(req, res) {
    const assignmentId = parseInt(req.params.id);
    const updateAssignment = Assignments.find(a => a.id === assignmentId);
    
    if (updateAssignment) {
        res.render('updateAssignment', { updateAssignment });
    } else {
        res.status(404).send('Assignment not found');
    }
});

// Update assignment (POST)
app.post('/Assignments/:id/update', function(req, res) {
    const assignmentId = parseInt(req.params.id);
    const { AssignmentName, course, dueDate, hours, priority } = req.body;
    
    // Find and update the assignment
    Assignments = Assignments.map(assignment => {
        if (assignment.id === assignmentId) {
            return {
                ...assignment,
                name: AssignmentName,
                course: course || '',
                dueDate: dueDate,
                hours: hours || 0,
                priority: priority || 'Medium'
            };
        }
        return assignment;
    });
    
    // Go back to home page
    res.redirect('/');
});

// Delete assignment
app.post('/Assignments/:id/delete', function(req, res) {
    const assignmentId = parseInt(req.params.id);
    
    // Remove assignment from array
    Assignments = Assignments.filter(assignment => assignment.id !== assignmentId);
    
    // Go back to home page
    res.redirect('/');
});

// DELETE via GET (alternative - keep for compatibility)
app.get('/Assignments/:id/delete', function(req, res) {
    const assignmentId = parseInt(req.params.id);
    Assignments = Assignments.filter(assignment => assignment.id !== assignmentId);
    res.redirect('/');
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});