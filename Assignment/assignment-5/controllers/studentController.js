const mongoose = require('mongoose');
const Student = require('../models/Student');

const editableFields = ['name', 'email', 'age', 'course', 'enrollmentDate'];

function getStudentId(value, res) {
  if (!/^[a-f\d]{24}$/i.test(value)) {
    res.status(400).json({ message: 'Student ID must be a valid MongoDB ObjectId.' });
    return null;
  }
  return new mongoose.Types.ObjectId(value);
}

function getEditableBody(body, res, { partial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({ message: 'Request body must be a JSON object.' });
    return null;
  }
  const fields = {};
  for (const field of editableFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) fields[field] = body[field];
  }
  if (!partial && editableFields.slice(0, 4).some((field) => fields[field] === undefined)) {
    res.status(400).json({ message: 'name, email, age, and course are required.' });
    return null;
  }
  if (partial && Object.keys(fields).length === 0) {
    res.status(400).json({ message: 'Provide at least one student field to update.' });
    return null;
  }
  return fields;
}

function sendDatabaseError(error, res) {
  if (error.code === 11000) {
    return res.status(400).json({ message: 'A student with this email address already exists.' });
  }
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: error.message });
  }
  console.error(error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
}

async function listStudents(req, res) {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (!Number.isFinite(minAge) || minAge < 0) {
        return res.status(400).json({ message: 'minAge must be a non-negative number.' });
      }
      filter.age = { $gte: minAge };
    }
    return res.json(await Student.find(filter).sort({ name: 1 }));
  } catch (error) {
    return sendDatabaseError(error, res);
  }
}

async function getStudent(req, res) {
  const id = getStudentId(req.params.id, res);
  if (!id) return;
  try {
    const student = await Student.findById(id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    return res.json(student);
  } catch (error) {
    return sendDatabaseError(error, res);
  }
}

async function createStudent(req, res) {
  const fields = getEditableBody(req.body, res);
  if (!fields) return;
  try {
    const student = await Student.create(fields);
    return res.status(201).json(student);
  } catch (error) {
    return sendDatabaseError(error, res);
  }
}

async function updateStudent(req, res) {
  const id = getStudentId(req.params.id, res);
  if (!id) return;
  const fields = getEditableBody(req.body, res, { partial: true });
  if (!fields) return;
  try {
    const student = await Student.findByIdAndUpdate(id, { $set: fields }, {
      new: true,
      runValidators: true,
      context: 'query'
    });
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    return res.json(student);
  } catch (error) {
    return sendDatabaseError(error, res);
  }
}

async function deleteStudent(req, res) {
  const id = getStudentId(req.params.id, res);
  if (!id) return;
  try {
    const student = await Student.findByIdAndDelete(id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    return res.json({ message: 'Student deleted successfully.', student });
  } catch (error) {
    return sendDatabaseError(error, res);
  }
}

module.exports = { listStudents, getStudent, createStudent, updateStudent, deleteStudent };
