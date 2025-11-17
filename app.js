const express = require('express');
const bodyparser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');
const Student = require('./models/student');

const app = express();
const port = 5500;

app.use(express.static(path.join(__dirname, "public")));
app.set('view engine', 'ejs');
app.use(bodyparser.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/StudentDB')
  .then(() => console.log("DB Connected"))
  .catch(err => console.log("DB not connected " + err));

app.get('/', (req, res) => {
  res.render('index', {
    success: null,
    error: null,
    student: null,
    removedStudent: null,
    updatedStudent: null
  });
});

app.post('/save', async (req, res) => {
  const { rollno, name, degree, college } = req.body;

  try {
    const check = await Student.findOne({ rollno });

    if (check) {
      return res.render('index', {
        success: null,
        error: 'Student already exists!',
        student: null,
        removedStudent: null,
        updatedStudent: null
      });
    }

    const data = new Student({ rollno, name, degree, college });
    await data.save();

    res.render('index', {
      success: 'Student saved successfully!',
      error: null,
      student: null,
      removedStudent: null,
      updatedStudent: null
    });

  } catch (err) {
    res.render('index', {
      success: null,
      error: 'Failed to save Student',
      student: null,
      removedStudent: null,
      updatedStudent: null
    });
  }
});

app.post('/search', async (req, res) => {
  const { rollno } = req.body;

  try {
    const search = await Student.findOne({ rollno }, { _id: 0 });

    if (!search) {
      return res.render('index', {
        success: null,
        error: 'Student not found',
        student: null,
        removedStudent: null,
        updatedStudent: null
      });
    }

    res.render('index', {
      success: null,
      error: null,
      student: search,
      removedStudent: null,
      updatedStudent: null
    });

  } catch (err) {
    res.render('index', {
      success: null,
      error: 'Error searching student!',
      student: null,
      removedStudent: null,
      updatedStudent: null
    });
  }
});

app.post('/remove', async (req, res) => {
  const { rollno } = req.body;

  try {
    const student = await Student.findOne({ rollno });

    if (!student) {
      return res.render('index', {
        success: null,
        error: "Student not found!",
        student: null,
        removedStudent: null,
        updatedStudent: null
      });
    }

    await Student.deleteOne({ rollno });

    res.render('index', {
      success: "Student removed successfully!",
      error: null,
      student: null,
      removedStudent: student,
      updatedStudent: null
    });

  } catch (err) {
    res.render('index', {
      success: null,
      error: "Error removing student!",
      student: null,
      removedStudent: null,
      updatedStudent: null
    });
  }
});


app.post('/update', async (req, res) => {
  const { rollno, name, degree, college } = req.body;

  try {
    const student = await Student.findOne({ rollno });

    if (!student) {
      return res.render('index', {
        success: null,
        error: "Student not found",
        student: null,
        removedStudent: null,
        updatedStudent: null
      });
    }

    await Student.updateOne(
      { rollno },
      { name, degree, college }
    );

    const newDetails = await Student.findOne({ rollno });

    res.render('index', {
      success: "Student updated successfully!",
      error: null,
      student: null,
      removedStudent: null,
      updatedStudent: newDetails
    });

  } catch (err) {
    res.render('index', {
      success: null,
      error: "Error updating student",
      student: null,
      removedStudent: null,
      updatedStudent: null
    });
  }
});

app.listen(port, () => console.log(`Server running on port ${port}`));
