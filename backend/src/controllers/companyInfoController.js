import CompanyInfo from '../models/CompanyInfoModel.js';

export const getCompanyInfo = async (_req, res, next) => {
  try {
    const info = await CompanyInfo.findOne().lean();
    if (!info) {
      return res.status(404).json({
        success: false,
        message: 'Company information not found'
      });
    }
    res.status(200).json({
      success: true,
      data: info
    });
  } catch (err) {
    next(err);
  }
};
