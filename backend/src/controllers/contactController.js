import Inquiry from '../models/InquiryModel.js';

export const submitInquiry = async (req, res, next) => {
  try {
    const inquiry = new Inquiry(req.body);
    const savedInquiry = await inquiry.save();
    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: {
        id: savedInquiry._id,
        name: savedInquiry.name,
        email: savedInquiry.email,
        projectType: savedInquiry.projectType,
        createdAt: savedInquiry.createdAt
      }
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    next(err);
  }
};
