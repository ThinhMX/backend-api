const HSMModel = require('../models/hsmModel');

exports.getProductionReport = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        let data;

        // Nếu có ngày tháng -> Lọc theo ngày
        if (startDate && endDate) {
            const start = startDate.includes(':') ? startDate : startDate + ':00';
            const end = endDate.includes(':') ? endDate : endDate + ':59';
            console.log(`Fetching data from ${start} to ${end}`);
            data = await HSMModel.getReportByDateRange(start, end);
        } 
        // Nếu KHÔNG có ngày tháng -> Lấy tất cả (Theo yêu cầu của bạn)
        else {
            console.log('Fetching ALL data (No date filter provided)');
            data = await HSMModel.getAllReport();
        }

        res.status(200).json({
            success: true,
            count: data.length,
            data: data
        });
    } catch (error) {
        console.error('Error getting HSM report:', error);
        res.status(500).json({ 
            success: false,
            message: 'Lỗi server khi lấy dữ liệu báo cáo',
            error: error.message 
        });
    }
};