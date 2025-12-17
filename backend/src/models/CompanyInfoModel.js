import mongoose from 'mongoose';

const CompanyInfoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  tagline: {
    type: String,
    trim: true,
    maxlength: 150
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  longDescription: {
    type: String,
    trim: true,
    maxlength: 5000
  },
  foundedYear: {
    type: Number,
    min: 1800,
    max: new Date().getFullYear()
  },
  employees: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '500+']
  },
  headquarters: {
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
    },
    coordinates: {
      lat: {
        type: Number
      },
      lng: {
        type: Number
      }
    }
  },
  contact: {
    email: {
      type: String,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    fax: {
      type: String,
      trim: true
    },
    website: {
      type: String,
      trim: true
    }
  },
  socialMedia: {
    facebook: {
      type: String,
      trim: true
    },
    twitter: {
      type: String,
      trim: true
    },
    linkedin: {
      type: String,
      trim: true
    },
    instagram: {
      type: String,
      trim: true
    },
    youtube: {
      type: String,
      trim: true
    }
  },
  licenses: [{
    name: {
      type: String,
      trim: true
    },
    number: {
      type: String,
      trim: true
    },
    issuedBy: {
      type: String,
      trim: true
    },
    validUntil: {
      type: Date
    }
  }],
  certifications: [{
    name: {
      type: String,
      trim: true
    },
    issuedBy: {
      type: String,
      trim: true
    },
    year: {
      type: Number
    }
  }],
  awards: [{
    name: {
      type: String,
      trim: true
    },
    year: {
      type: Number
    },
    issuedBy: {
      type: String,
      trim: true
    }
  }],
  values: [{
    type: String,
    trim: true,
    maxlength: 100
  }],
  mission: {
    type: String,
    trim: true,
    maxlength: 500
  },
  vision: {
    type: String,
    trim: true,
    maxlength: 500
  },
  logo: {
    type: String,
    trim: true
  },
  coverImage: {
    type: String,
    trim: true
  },
  gallery: [{
    url: {
      type: String,
      trim: true
    },
    alt: {
      type: String,
      trim: true
    },
    caption: {
      type: String,
      trim: true
    }
  }]
}, {
  timestamps: true
});

CompanyInfoSchema.index({ name: 1 });

export default mongoose.model('CompanyInfo', CompanyInfoSchema);
