import AdminInquiry from '../models/AdminInquiryModel.js';

export const getAllInquiries = async (req, res, next) => {
  try {
    const {
      status,
      priority,
      projectType,
      budget,
      timeline,
      preferredContact,
      sortBy = 'createdAt',
      order = 'desc',
      page = 1,
      limit = 25
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (projectType) filter.projectType = projectType;
    if (budget) filter.budget = budget;
    if (timeline) filter.timeline = timeline;
    if (preferredContact) filter.preferredContact = preferredContact;

    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      AdminInquiry
        .find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      AdminInquiry.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: data.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data
    });
  } catch (err) {
    next(err);
  }
};
