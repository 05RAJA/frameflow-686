import mongoose from 'mongoose';

const NewServiceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: 200
  },
  category: {
    type: String,
    enum: ['general-contracting', 'design-build', 'construction-management', 'pre-construction', 'renovation', 'specialty-services'],
    required: true
  },
  icon: {
    type: String,
    trim: true
  },
  imageUrl: {
    type: String,
    trim: true
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  features: [{
    type: String,
    trim: true,
    maxlength: 150
  }],
  pricing: {
    type: {
      type: String,
      enum: ['fixed', 'hourly', 'sqft', 'custom'],
      default: 'custom'
    },
    startingPrice: {
      type: Number,
      min: 0
    },
    unit: {
      type: String,
      trim: true
    }
  },
  duration: {
    type: String,
    trim: true
  },
  active: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

NewServiceSchema.index({ category: 1, active: 1, order: 1 });
NewServiceSchema.index({ tags: 1 });

export default mongoose.model('NewService', NewServiceSchema);
