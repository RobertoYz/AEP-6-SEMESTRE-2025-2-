const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
  text: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['A Fazer', 'Fazendo', 'Feito'],
    default: 'A Fazer'
  },
  projectId: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);