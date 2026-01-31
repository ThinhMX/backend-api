const db = require('../config/db');

class HSMModel {
    // Query chung để select các cột và map tên
    static get selectQuery() {
        return `
            SELECT 
                -- Nhóm Định danh
                coilId AS coil_id,
                slabId AS slab_id,
                DATE_FORMAT(dateTime, '%d/%m/%Y %H:%i:%s') AS prod_date,
                alloyCode AS steel_grade,
                CustAlloyCode AS cust_alloy_code,
                
                -- Nhóm Sản xuất
                shift,
                crewId AS crew_id,
                prodTime AS prod_time,
                furnaceNo AS furnace_no,
                coilerNo AS coiler_no,
                
                -- Nhóm Kích thước (Dày/Rộng/Dài/KL)
                hExit AS target_thick_exit,
                hRes AS act_thick_res,
                PDIThick AS pdi_thick,
                
                wExit AS target_width_exit,
                wRes AS act_width_res,
                PDIWidth AS pdi_width,
                
                coilLengthX AS length_m,
                weight AS weight_kg,
                COILOUTDIA AS coil_out_dia,
                
                -- Nhóm Nhiệt độ
                cTemp AS target_temp_coil,
                ctRes AS act_temp_coil,
                tExit AS target_temp_exit,
                tRes AS act_temp_exit,
                txRm AS target_temp_rm,
                ttRes AS act_temp_rm,
                RMExitTemp AS rm_exit_temp,
                
                -- Nhóm Profile/Shape
                prof AS target_profile,
                prRes AS act_profile_res,
                Profile AS profile_val,
                Wedge AS wedge_val,
                
                -- Nhóm Chiến lược & Khác
                rmStrategy AS rm_strategy,
                csStrategy AS cs_strategy,
                EHPUsed AS ehp_used,
                SSPActive AS ssp_active,
                
                -- Trạng thái (Hardcode vì DB không có)
                'PRODUCED' AS status
            FROM hsm_coil
        `;
    }

    // Lấy theo khoảng thời gian
    static async getReportByDateRange(startDate, endDate) {
        const sql = `${this.selectQuery} WHERE dateTime BETWEEN ? AND ? ORDER BY dateTime DESC`;
        try {
            const [rows] = await db.execute(sql, [startDate, endDate]);
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Lấy TẤT CẢ dữ liệu
    static async getAllReport() {
        const sql = `${this.selectQuery} ORDER BY dateTime DESC`;
        try {
            const [rows] = await db.execute(sql);
            return rows;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = HSMModel;