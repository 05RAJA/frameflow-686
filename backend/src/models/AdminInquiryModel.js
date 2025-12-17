import mongoose from 'mongoose';

const AdminInquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  phone: {
    type: String,
    trim: true
  },
  company: {
    type: String,
    trim: true,
    maxlength: 100
  },
  projectType: {
    type: String,
    enum: ['residential', 'commercial', 'industrial', 'infrastructure', 'renovation', 'other'],
    required: true
  },
  budget: {
    type: String,
    enum: ['under-10k', '10k-50k', '50k-100k', '100k-500k', 'over-500k', 'discuss'],
    default: 'discuss'
  },
  timeline: {
    type: String,
    enum: ['asap', '1-3-months', '3-6-months', '6-12-months', 'over-1-year', 'discuss'],
    default: 'discuss'
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  location: {
    address: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    country: {
      type: String,
      trim: true
    }
  },
  preferredContact: {
    type: String,
    enum: ['email', 'phone'],
    default: 'email'
  },
  status: {
    type: String,
    enum: ['new', 'in-review', 'responded', 'closed'],
    default: 'new'
  },
  source: {
    type: String,
    trim: true,
    default: 'website'
  },
  notes: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  adminNotes: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
}, {
  timestamps: true
});

AdminInquirySchema.index({ status: 1, priority: 1, createdAt: -1 });
AdminInquirySchema.index({ email: 1 });

export default mongoose.model('AdminInquiry', AdminInquirySchema);
