/**
 * 节假日数据管理模块
 * 包含法定节假日、调休补班日期等数据
 * 支持动态更新和扩展
 */

class HolidayManager {
    constructor() {
        // 法定节假日数据
        this.holidays = {
            2024: [
                // 元旦节
                { month: 0, day: 1, name: '元旦', type: 'national' },
                
                // 春节假期
                { month: 1, day: 10, name: '春节', type: 'national' },
                { month: 1, day: 11, name: '春节', type: 'national' },
                { month: 1, day: 12, name: '春节', type: 'national' },
                { month: 1, day: 13, name: '春节', type: 'national' },
                { month: 1, day: 14, name: '春节', type: 'national' },
                { month: 1, day: 15, name: '春节', type: 'national' },
                { month: 1, day: 16, name: '春节', type: 'national' },
                { month: 1, day: 17, name: '春节', type: 'national' },
                
                // 清明节
                { month: 3, day: 4, name: '清明节', type: 'national' },
                { month: 3, day: 5, name: '清明节', type: 'national' },
                { month: 3, day: 6, name: '清明节', type: 'national' },
                
                // 劳动节
                { month: 4, day: 1, name: '劳动节', type: 'national' },
                { month: 4, day: 2, name: '劳动节', type: 'national' },
                { month: 4, day: 3, name: '劳动节', type: 'national' },
                { month: 4, day: 4, name: '劳动节', type: 'national' },
                { month: 4, day: 5, name: '劳动节', type: 'national' },
                
                // 端午节
                { month: 5, day: 10, name: '端午节', type: 'national' },
                
                // 中秋节
                { month: 8, day: 15, name: '中秋节', type: 'national' },
                { month: 8, day: 16, name: '中秋节', type: 'national' },
                { month: 8, day: 17, name: '中秋节', type: 'national' },
                
                // 国庆节
                { month: 9, day: 1, name: '国庆节', type: 'national' },
                { month: 9, day: 2, name: '国庆节', type: 'national' },
                { month: 9, day: 3, name: '国庆节', type: 'national' },
                { month: 9, day: 4, name: '国庆节', type: 'national' },
                { month: 9, day: 5, name: '国庆节', type: 'national' },
                { month: 9, day: 6, name: '国庆节', type: 'national' },
                { month: 9, day: 7, name: '国庆节', type: 'national' }
            ],
            
            2025: [
                // 元旦节
                { month: 0, day: 1, name: '元旦', type: 'national' },
                
                // 春节假期 (预估)
                { month: 0, day: 28, name: '春节', type: 'national' },
                { month: 0, day: 29, name: '春节', type: 'national' },
                { month: 0, day: 30, name: '春节', type: 'national' },
                { month: 0, day: 31, name: '春节', type: 'national' },
                { month: 1, day: 1, name: '春节', type: 'national' },
                { month: 1, day: 2, name: '春节', type: 'national' },
                { month: 1, day: 3, name: '春节', type: 'national' },
                
                // 清明节 (预估)
                { month: 3, day: 4, name: '清明节', type: 'national' },
                { month: 3, day: 5, name: '清明节', type: 'national' },
                { month: 3, day: 6, name: '清明节', type: 'national' },
                
                // 劳动节 (预估)
                { month: 4, day: 1, name: '劳动节', type: 'national' },
                { month: 4, day: 2, name: '劳动节', type: 'national' },
                { month: 4, day: 3, name: '劳动节', type: 'national' },
                { month: 4, day: 4, name: '劳动节', type: 'national' },
                { month: 4, day: 5, name: '劳动节', type: 'national' },
                
                // 端午节 (预估)
                { month: 4, day: 31, name: '端午节', type: 'national' },
                { month: 5, day: 1, name: '端午节', type: 'national' },
                { month: 5, day: 2, name: '端午节', type: 'national' },
                
                // 中秋节 (预估)
                { month: 9, day: 6, name: '中秋节', type: 'national' },
                
                // 国庆节 (预估)
                { month: 9, day: 1, name: '国庆节', type: 'national' },
                { month: 9, day: 2, name: '国庆节', type: 'national' },
                { month: 9, day: 3, name: '国庆节', type: 'national' },
                { month: 9, day: 4, name: '国庆节', type: 'national' },
                { month: 9, day: 5, name: '国庆节', type: 'national' },
                { month: 9, day: 7, name: '国庆节', type: 'national' },
                { month: 9, day: 8, name: '国庆节', type: 'national' }
            ]
        };
        
        // 调休补班日期数据
        this.workdayCompensations = {
            2024: [
                // 春节调休
                { month: 1, day: 4, name: '春节调休', reason: '补2月12日班' },
                { month: 1, day: 18, name: '春节调休', reason: '补2月16日班' },
                
                // 清明节调休
                { month: 3, day: 7, name: '清明节调休', reason: '补4月5日班' },
                
                // 劳动节调休
                { month: 3, day: 28, name: '劳动节调休', reason: '补4月29日班' },
                { month: 4, day: 11, name: '劳动节调休', reason: '补5月3日班' },
                
                // 国庆节调休
                { month: 8, day: 14, name: '国庆节调休', reason: '补9月16日班' },
                { month: 9, day: 12, name: '国庆节调休', reason: '补10月7日班' }
            ],
            
            2025: [
                // 春节调休 (预估)
                { month: 0, day: 26, name: '春节调休', reason: '补1月29日班' },
                { month: 1, day: 8, name: '春节调休', reason: '补2月3日班' },
                
                // 劳动节调休 (预估)
                { month: 3, day: 27, name: '劳动节调休', reason: '补4月28日班' },
                
                // 国庆节调休 (预估)
                { month: 8, day: 28, name: '国庆节调休', reason: '补9月29日班' },
                { month: 9, day: 11, name: '国庆节调休', reason: '补10月6日班' }
            ]
        };
        
        // 传统节日数据（非法定假日）
        this.traditionalFestivals = {
            // 固定日期的传统节日
            fixed: [
                { month: 1, day: 14, name: '情人节' },
                { month: 2, day: 8, name: '妇女节' },
                { month: 2, day: 12, name: '植树节' },
                { month: 3, day: 1, name: '愚人节' },
                { month: 4, day: 1, name: '劳动节' },
                { month: 4, day: 4, name: '青年节' },
                { month: 5, day: 1, name: '儿童节' },
                { month: 7, day: 1, name: '建党节' },
                { month: 7, day: 1, name: '建军节' },
                { month: 8, day: 10, name: '教师节' },
                { month: 9, day: 1, name: '国庆节' },
                { month: 11, day: 25, name: '圣诞节' }
            ],
            
            // 农历节日（需要转换）
            lunar: [
                { lunarMonth: 1, lunarDay: 1, name: '春节' },
                { lunarMonth: 1, lunarDay: 15, name: '元宵节' },
                { lunarMonth: 2, lunarDay: 2, name: '龙抬头' },
                { lunarMonth: 5, lunarDay: 5, name: '端午节' },
                { lunarMonth: 7, lunarDay: 7, name: '七夕节' },
                { lunarMonth: 7, lunarDay: 15, name: '中元节' },
                { lunarMonth: 8, lunarDay: 15, name: '中秋节' },
                { lunarMonth: 9, lunarDay: 9, name: '重阳节' },
                { lunarMonth: 12, lunarDay: 8, name: '腊八节' },
                { lunarMonth: 12, lunarDay: 23, name: '小年' }
            ]
        };
    }

    /**
     * 判断指定日期是否为法定节假日
     * @param {number} year 年份
     * @param {number} month 月份 (0-11)
     * @param {number} day 日期
     * @returns {boolean|object} 如果是节假日返回节假日信息，否则返回false
     */
    isHoliday(year, month, day) {
        const yearHolidays = this.holidays[year] || [];
        return yearHolidays.find(holiday => 
            holiday.month === month && holiday.day === day
        ) || false;
    }

    /**
     * 判断指定日期是否为调休补班日
     * @param {number} year 年份
     * @param {number} month 月份 (0-11)
     * @param {number} day 日期
     * @returns {boolean|object} 如果是调休补班日返回相关信息，否则返回false
     */
    isWorkdayCompensation(year, month, day) {
        const yearCompensations = this.workdayCompensations[year] || [];
        return yearCompensations.find(comp => 
            comp.month === month && comp.day === day
        ) || false;
    }

    /**
     * 获取指定年份的所有节假日
     * @param {number} year 年份
     * @returns {array} 节假日数组
     */
    getYearHolidays(year) {
        return this.holidays[year] || [];
    }

    /**
     * 获取指定年份的所有调休补班日
     * @param {number} year 年份
     * @returns {array} 调休补班日数组
     */
    getYearWorkdayCompensations(year) {
        return this.workdayCompensations[year] || [];
    }

    /**
     * 添加新的节假日
     * @param {number} year 年份
     * @param {object} holiday 节假日信息
     */
    addHoliday(year, holiday) {
        if (!this.holidays[year]) {
            this.holidays[year] = [];
        }
        this.holidays[year].push(holiday);
        this.sortHolidays(year);
    }

    /**
     * 添加新的调休补班日
     * @param {number} year 年份
     * @param {object} compensation 调休补班日信息
     */
    addWorkdayCompensation(year, compensation) {
        if (!this.workdayCompensations[year]) {
            this.workdayCompensations[year] = [];
        }
        this.workdayCompensations[year].push(compensation);
        this.sortWorkdayCompensations(year);
    }

    /**
     * 对指定年份的节假日进行排序
     * @param {number} year 年份
     */
    sortHolidays(year) {
        if (this.holidays[year]) {
            this.holidays[year].sort((a, b) => {
                if (a.month !== b.month) {
                    return a.month - b.month;
                }
                return a.day - b.day;
            });
        }
    }

    /**
     * 对指定年份的调休补班日进行排序
     * @param {number} year 年份
     */
    sortWorkdayCompensations(year) {
        if (this.workdayCompensations[year]) {
            this.workdayCompensations[year].sort((a, b) => {
                if (a.month !== b.month) {
                    return a.month - b.month;
                }
                return a.day - b.day;
            });
        }
    }

    /**
     * 从API更新节假日数据（预留接口）
     * @param {number} year 年份
     * @returns {Promise} 更新结果
     */
    async updateHolidaysFromAPI(year) {
        try {
            // 这里可以调用实际的API接口获取最新的节假日数据
            // const response = await fetch(`/api/holidays/${year}`);
            // const data = await response.json();
            // this.holidays[year] = data.holidays;
            // this.workdayCompensations[year] = data.compensations;
            
            console.log(`节假日数据更新功能预留，年份：${year}`);
            return { success: true, message: '节假日数据更新成功' };
        } catch (error) {
            console.error('节假日数据更新失败:', error);
            return { success: false, message: '节假日数据更新失败' };
        }
    }

    /**
     * 获取节假日统计信息
     * @param {number} year 年份
     * @returns {object} 统计信息
     */
    getHolidayStats(year) {
        const holidays = this.holidays[year] || [];
        const compensations = this.workdayCompensations[year] || [];
        
        return {
            totalHolidays: holidays.length,
            totalCompensations: compensations.length,
            holidaysByType: holidays.reduce((acc, holiday) => {
                acc[holiday.type] = (acc[holiday.type] || 0) + 1;
                return acc;
            }, {}),
            holidaysByMonth: holidays.reduce((acc, holiday) => {
                acc[holiday.month] = (acc[holiday.month] || 0) + 1;
                return acc;
            }, {})
        };
    }
}

// 创建全局节假日管理器实例
window.holidayManager = new HolidayManager();