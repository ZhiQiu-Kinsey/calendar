/**
 * 智能日历应用主要JavaScript文件
 * 实现日历显示、农历转换、工作制配置、节假日管理等功能
 */

class SmartCalendar {
    constructor() {
        // 当前显示的年月
        this.currentDate = new Date();
        this.currentYear = this.currentDate.getFullYear();
        this.currentMonth = this.currentDate.getMonth();
        
        // 工作制模式：double(双休), single(单休), alternate(大小周)
        this.workMode = 'double';
        this.weekStartDay = 1; // 一周起始日：0(周日), 1(周一)
        
        // 大小周模式基于工作制选择自动启用
        
        // 大小周模式的当前周类型设置
        this.startWeekType = 'big'; // 当前周类型：big(大周), small(小周)
        
        // 初始化
        this.init();
    }

    /**
     * 初始化日历应用
     */
    init() {
        this.initializeSettings();
        this.bindEvents();
        this.render();
    }

    /**
     * 初始化设置
     * 设置UI控件的默认值
     */
    initializeSettings() {
        // 设置工作制模式默认值
        document.getElementById('workMode').value = this.workMode;
        
        // 设置一周起始日默认值
        document.getElementById('weekStart').value = this.weekStartDay.toString();
        

        
        // 设置起始周类型默认值
        document.getElementById('startWeekType').value = this.startWeekType;
        
        // 根据工作制设置大小周配置的显示状态
        this.toggleAlternateWeekConfig();
        

        
        // 初始化大小周配置界面显示状态
        this.toggleAlternateWeekConfig();
    }

    /**
     * 渲染星期标题
     * 显示星期标题行，根据一周起始日设置调整顺序
     */
    renderWeekHeaders() {
        const weekHeaders = document.getElementById('weekHeaders');
        const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
        
        // 根据一周起始日设置调整星期标题顺序
        const adjustedWeekDays = [];
        for (let i = 0; i < 7; i++) {
            adjustedWeekDays.push(weekDays[(this.weekStartDay + i) % 7]);
        }
        
        weekHeaders.innerHTML = '';
        adjustedWeekDays.forEach(day => {
            const header = document.createElement('div');
            header.className = 'p-3 text-center font-semibold text-gray-700 bg-gray-50';
            header.textContent = '周' + day;
            weekHeaders.appendChild(header);
        });
    }

    /**
     * 渲染日历
     * 更新月份显示、星期标题和日历网格
     */
    render() {
        this.updateMonthDisplay();
        this.renderWeekHeaders();
        this.renderCalendar();
    }

    /**
     * 绑定事件监听器
     * 处理用户交互事件
     */
    bindEvents() {
        // 上一月按钮点击事件
        document.getElementById('prevMonth').addEventListener('click', () => {
            // 更新currentDate对象
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            // 同步更新年月属性
            this.currentYear = this.currentDate.getFullYear();
            this.currentMonth = this.currentDate.getMonth();
            this.render();
        });

        // 下一月按钮点击事件
        document.getElementById('nextMonth').addEventListener('click', () => {
            // 更新currentDate对象
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            // 同步更新年月属性
            this.currentYear = this.currentDate.getFullYear();
            this.currentMonth = this.currentDate.getMonth();
            this.render();
        });

        // 工作制模式切换事件
        document.getElementById('workMode').addEventListener('change', (e) => {
            this.workMode = e.target.value;
            // 当选择大小周工作制时，自动显示大小周配置
            this.toggleAlternateWeekConfig();
            this.render();
        });

        // 一周起始日设置事件
        document.getElementById('weekStart').addEventListener('change', (e) => {
            this.weekStartDay = parseInt(e.target.value);
            this.render();
        });



        // 起始周类型设置事件
        document.getElementById('startWeekType').addEventListener('change', (e) => {
            this.startWeekType = e.target.value;
            this.render();
        });


        
        // 模态框关闭事件
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });
        
        // 点击模态框背景关闭
        document.getElementById('dateModal').addEventListener('click', (e) => {
            if (e.target.id === 'dateModal') {
                this.closeModal();
            }
        });
        
        // ESC键关闭模态框
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    /**
     * 切换大小周配置界面显示
     * 根据工作制选择显示或隐藏大小周相关配置项
     */
    toggleAlternateWeekConfig() {
        const startWeekConfig = document.getElementById('startWeekConfig');
        
        if (this.workMode === 'alternate') {
            // 当工作制为大小周时，显示大小周相关配置
            startWeekConfig.style.display = 'block';
        } else {
            // 其他工作制时，隐藏大小周相关配置
            startWeekConfig.style.display = 'none';
        }
    }

    /**
     * 上一个月
     */
    previousMonth() {
        if (this.currentMonth === 0) {
            this.currentMonth = 11;
            this.currentYear--;
        } else {
            this.currentMonth--;
        }
        this.renderCalendar();
        this.updateMonthDisplay();
    }

    /**
     * 下一个月
     */
    nextMonth() {
        if (this.currentMonth === 11) {
            this.currentMonth = 0;
            this.currentYear++;
        } else {
            this.currentMonth++;
        }
        this.renderCalendar();
        this.updateMonthDisplay();
    }

    /**
     * 更新月份显示
     */
    updateMonthDisplay() {
        const monthNames = [
            '一月', '二月', '三月', '四月', '五月', '六月',
            '七月', '八月', '九月', '十月', '十一月', '十二月'
        ];
        document.getElementById('currentMonth').textContent = 
            `${this.currentYear}年 ${monthNames[this.currentMonth]}`;
    }

    /**
     * 获取指定月份的天数
     */
    getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    /**
     * 获取指定月份第一天是星期几（0=周日, 1=周一, ..., 6=周六）
     */
    getFirstDayOfMonth(year, month) {
        return new Date(year, month, 1).getDay();
    }

    /**
     * 判断是否为今天
     */
    isToday(year, month, day) {
        const today = new Date();
        return year === today.getFullYear() && 
               month === today.getMonth() && 
               day === today.getDate();
    }

    /**
     * 判断是否为周末
     */
    isWeekend(year, month, day) {
        const date = new Date(year, month, day);
        const dayOfWeek = date.getDay();
        return dayOfWeek === 0 || dayOfWeek === 6; // 周日或周六
    }

    /**
     * 判断是否为休息日（根据工作制模式）
     */
    isRestDay(year, month, day) {
        const date = new Date(year, month, day);
        const dayOfWeek = date.getDay();
        
        // 首先检查是否为法定节假日
        if (this.isHoliday(year, month, day)) {
            return true;
        }
        
        // 检查是否为调休补班日
        if (this.isWorkdayCompensation(year, month, day)) {
            return false;
        }
        
        switch (this.workMode) {
            case 'double': // 双休模式
                return dayOfWeek === 0 || dayOfWeek === 6;
            
            case 'single': // 单休模式
                return dayOfWeek === 0;
            
            case 'alternate': // 大小周模式
                if (dayOfWeek === 0) return true; // 周日总是休息
                if (dayOfWeek === 6) { // 周六需要判断是否为大周
                    return this.isAlternateWeekRest(date);
                }
                return false;
            
            default:
                return false;
        }
    }

    /**
     * 判断大小周模式下是否为休息日
     * 基于当前周类型和周数计算是否为大周
     * @param {Date} date - 要判断的日期
     * @returns {boolean} 是否为大周的周六（休息日）
     */
    isAlternateWeekRest(date) {
        // 获取当前日期是一年中的第几周
        const startOfYear = new Date(date.getFullYear(), 0, 1);
        const daysDiff = Math.floor((date - startOfYear) / (1000 * 60 * 60 * 24));
        const weekNumber = Math.floor(daysDiff / 7) + 1;
        
        // 根据当前周类型设置判断当前周是否为大周
        let isBigWeek;
        if (this.startWeekType === 'big') {
            // 当前周为大周：偶数周为大周，奇数周为小周
            isBigWeek = weekNumber % 2 === 0;
        } else {
            // 当前周为小周：奇数周为大周，偶数周为小周
            isBigWeek = weekNumber % 2 === 1;
        }
        
        return isBigWeek;
    }

    /**
     * 获取农历日期信息
     * 返回完整的农历年月日信息，包括天干地支年份
     */
    getLunarDate(year, month, day) {
        try {
            // 使用lunar-javascript库进行农历转换
            const solar = Solar.fromYmd(year, month + 1, day);
            const lunar = solar.getLunar();
            
            // 获取天干地支年份
            const lunarYear = lunar.getYearInGanZhi() + '年';
            const lunarMonthName = lunar.getMonthInChinese();
            const lunarMonth = lunarMonthName + '月';  // 确保包含"月"字
            const lunarDay = lunar.getDayInChinese();
            
            // 组合完整的农历日期
            const fullLunarDate = lunarYear + lunarMonth + lunarDay;
            
            return {
                year: lunarYear,                    // 农历年份（天干地支）
                month: lunarMonth,                  // 农历月份
                day: lunarDay,                      // 农历日期
                monthDay: lunarMonth + lunarDay,    // 农历月日组合（用于日历格子显示）
                fullDate: fullLunarDate,            // 完整农历日期（用于详细显示）
                festival: lunar.getFestivals().join(' ') || '',  // 农历节日
                jieQi: lunar.getJieQi() || ''       // 节气
            };
        } catch (error) {
            console.warn('农历转换失败:', error);
            return {
                year: '',
                month: '',
                day: '',
                monthDay: '',
                fullDate: '',
                festival: '',
                jieQi: ''
            };
        }
    }

    /**
     * 获取黄历信息
     */
    getHuangLiInfo(year, month, day) {
        try {
            const solar = Solar.fromYmd(year, month + 1, day);
            const lunar = solar.getLunar();
            
            // 获取宜忌信息
            const yi = lunar.getDayYi();
            const ji = lunar.getDayJi();
            
            return {
                yi: yi.slice(0, 2).join(' '), // 只显示前两个
                ji: ji.slice(0, 2).join(' ')  // 只显示前两个
            };
        } catch (error) {
            console.warn('黄历信息获取失败:', error);
            return {
                yi: '',
                ji: ''
            };
        }
    }

    /**
     * 判断是否为法定节假日
     */
    isHoliday(year, month, day) {
        return window.holidayManager ? 
            window.holidayManager.isHoliday(year, month, day) : false;
    }

    /**
     * 判断是否为调休补班日
     */
    isWorkdayCompensation(year, month, day) {
        return window.holidayManager ? 
            window.holidayManager.isWorkdayCompensation(year, month, day) : false;
    }

    /**
     * 获取节假日信息
     */
    getHolidayInfo(year, month, day) {
        const holiday = this.isHoliday(year, month, day);
        const compensation = this.isWorkdayCompensation(year, month, day);
        
        return {
            isHoliday: !!holiday,
            isCompensation: !!compensation,
            holidayName: holiday ? holiday.name : '',
            compensationReason: compensation ? compensation.reason : ''
        };
    }

    /**
     * 渲染日历
     */
    renderCalendar() {
        const calendarGrid = document.getElementById('calendarGrid');
        calendarGrid.innerHTML = '';
        
        const daysInMonth = this.getDaysInMonth(this.currentYear, this.currentMonth);
        const firstDay = this.getFirstDayOfMonth(this.currentYear, this.currentMonth);
        
        // 根据一周起始日设置调整起始位置
        const adjustedFirstDay = (firstDay - this.weekStartDay + 7) % 7;
        
        // 添加上个月的尾部日期（填充空白）
        const prevMonth = this.currentMonth === 0 ? 11 : this.currentMonth - 1;
        const prevYear = this.currentMonth === 0 ? this.currentYear - 1 : this.currentYear;
        const daysInPrevMonth = this.getDaysInMonth(prevYear, prevMonth);
        
        for (let i = adjustedFirstDay - 1; i >= 0; i--) {
            const day = daysInPrevMonth - i;
            const cell = this.createDateCell(prevYear, prevMonth, day, true);
            calendarGrid.appendChild(cell);
        }
        
        // 添加当前月的日期
        for (let day = 1; day <= daysInMonth; day++) {
            const cell = this.createDateCell(this.currentYear, this.currentMonth, day, false);
            calendarGrid.appendChild(cell);
        }
        
        // 添加下个月的开头日期（填充剩余空白）
        const totalCells = calendarGrid.children.length;
        const remainingCells = 42 - totalCells; // 6行 × 7列 = 42个单元格
        const nextMonth = this.currentMonth === 11 ? 0 : this.currentMonth + 1;
        const nextYear = this.currentMonth === 11 ? this.currentYear + 1 : this.currentYear;
        
        for (let day = 1; day <= remainingCells; day++) {
            const cell = this.createDateCell(nextYear, nextMonth, day, true);
            calendarGrid.appendChild(cell);
        }
    }

    /**
     * 创建日期单元格
     */
    createDateCell(year, month, day, isOtherMonth) {
        const cell = document.createElement('div');
        cell.className = 'date-cell bg-white border border-gray-100 p-2 cursor-pointer';
        
        // 如果是其他月份的日期，添加淡化样式
        if (isOtherMonth) {
            cell.classList.add('opacity-30');
        }
        
        // 判断各种状态
        const isToday = this.isToday(year, month, day);
        const isWeekend = this.isWeekend(year, month, day);
        const holidayInfo = this.getHolidayInfo(year, month, day);
        const isHoliday = holidayInfo.isHoliday;
        const isWorkdayComp = holidayInfo.isCompensation;
        const isRestDay = this.isRestDay(year, month, day);
        
        // 应用样式
        if (isToday) {
            cell.classList.add('today');
        } else if (isHoliday) {
            cell.classList.add('holiday');
        } else if (isWorkdayComp) {
            cell.classList.add('workday-compensation');
        } else if (isWeekend) {
            cell.classList.add('weekend');
        }
        
        // 添加休息日标识
        if (isRestDay && !isOtherMonth) {
            cell.classList.add('rest-day');
        }
        
        // 获取农历和黄历信息
        const lunarInfo = this.getLunarDate(year, month, day);
        const huangLiInfo = this.getHuangLiInfo(year, month, day);
        
        // 构建单元格内容
        cell.innerHTML = `
            <div class="flex flex-col h-full">
                <div class="flex justify-between items-start mb-1">
                    <span class="text-lg font-semibold ${isToday ? 'text-white' : 'text-gray-900'}">${day}</span>
                    ${lunarInfo.jieQi ? `<span class="text-xs text-orange-600 font-medium">${lunarInfo.jieQi}</span>` : ''}
                </div>
                
                <div class="flex-1 space-y-1">
                    <div class="lunar-text ${isToday ? 'text-blue-100' : 'text-gray-600'}">
                        ${lunarInfo.monthDay}
                    </div>
                    
                    ${holidayInfo.holidayName ? `
                        <div class="text-xs text-red-600 font-bold bg-red-50 px-1 rounded">
                            ${holidayInfo.holidayName}
                        </div>
                    ` : ''}
                    
                    ${holidayInfo.compensationReason ? `
                        <div class="text-xs text-purple-600 font-medium bg-purple-50 px-1 rounded">
                            补班
                        </div>
                    ` : ''}
                    
                    ${lunarInfo.festival ? `
                        <div class="text-xs text-orange-600 font-medium">
                            ${lunarInfo.festival}
                        </div>
                    ` : ''}
                    
                    <div class="huangli-text ${isToday ? 'text-blue-100' : 'text-gray-500'}">
                        ${huangLiInfo.yi ? `宜: ${huangLiInfo.yi}` : ''}
                        ${huangLiInfo.ji ? `<br>忌: ${huangLiInfo.ji}` : ''}
                    </div>
                </div>
            </div>
        `;
        
        // 设置鼠标悬停提示，显示完整农历信息
        const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        const date = new Date(year, month, day);
        const weekDay = weekDays[date.getDay()];
        const tooltipText = `${year}年${month + 1}月${day}日 ${weekDay}\n农历：${lunarInfo.fullDate}${lunarInfo.festival ? '\n' + lunarInfo.festival : ''}${lunarInfo.jieQi ? '\n' + lunarInfo.jieQi : ''}`;
        cell.title = tooltipText;
        
        // 添加点击事件
        cell.addEventListener('click', () => {
            this.onDateClick(year, month, day);
        });
        
        return cell;
    }

    /**
     * 日期点击事件处理
     */
    onDateClick(year, month, day) {
        const date = new Date(year, month, day);
        const lunarInfo = this.getLunarDate(year, month, day);
        const huangLiInfo = this.getHuangLiInfo(year, month, day);
        const holidayInfo = this.getHolidayInfo(year, month, day);
        
        this.showDateModal(year, month, day, lunarInfo, huangLiInfo, holidayInfo);
    }

    /**
     * 显示日期详情模态框
     */
    showDateModal(year, month, day, lunarInfo, huangLiInfo, holidayInfo) {
        const modal = document.getElementById('dateModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');
        
        // 设置标题
        const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        const date = new Date(year, month, day);
        const weekDay = weekDays[date.getDay()];
        modalTitle.textContent = `${year}年${month + 1}月${day}日 ${weekDay}`;
        
        // 构建内容
        let content = `
            <div class="space-y-4">
                <!-- 基本信息 -->
                <div class="bg-gray-50 rounded-lg p-4">
                    <h4 class="font-semibold text-gray-900 mb-2">基本信息</h4>
                    <div class="grid grid-cols-2 gap-2 text-sm">
                        <div>公历：${year}年${month + 1}月${day}日</div>
                        <div>星期：${weekDay}</div>
                        <div>农历：${lunarInfo.fullDate}</div>
                        <div>工作日：${this.isRestDay(year, month, day) ? '休息日' : '工作日'}</div>
                    </div>
                </div>
        `;
        
        // 节假日信息
        if (holidayInfo.isHoliday || holidayInfo.isCompensation) {
            content += `
                <div class="bg-red-50 rounded-lg p-4">
                    <h4 class="font-semibold text-red-900 mb-2">节假日信息</h4>
                    <div class="text-sm text-red-800">
                        ${holidayInfo.isHoliday ? `<div class="mb-1">🎉 ${holidayInfo.holidayName}</div>` : ''}
                        ${holidayInfo.isCompensation ? `<div>💼 调休补班日</div>` : ''}
                        ${holidayInfo.compensationReason ? `<div class="text-xs mt-1 text-red-600">${holidayInfo.compensationReason}</div>` : ''}
                    </div>
                </div>
            `;
        }
        
        // 传统节日和节气
        if (lunarInfo.festival || lunarInfo.jieQi) {
            content += `
                <div class="bg-orange-50 rounded-lg p-4">
                    <h4 class="font-semibold text-orange-900 mb-2">传统节日</h4>
                    <div class="text-sm text-orange-800">
                        ${lunarInfo.festival ? `<div>🏮 ${lunarInfo.festival}</div>` : ''}
                        ${lunarInfo.jieQi ? `<div>🌸 ${lunarInfo.jieQi}</div>` : ''}
                    </div>
                </div>
            `;
        }
        
        // 黄历信息
        if (huangLiInfo.yi || huangLiInfo.ji) {
            content += `
                <div class="bg-blue-50 rounded-lg p-4">
                    <h4 class="font-semibold text-blue-900 mb-2">黄历宜忌</h4>
                    <div class="text-sm text-blue-800 space-y-1">
                        ${huangLiInfo.yi ? `<div>✅ 宜：${huangLiInfo.yi}</div>` : ''}
                        ${huangLiInfo.ji ? `<div>❌ 忌：${huangLiInfo.ji}</div>` : ''}
                    </div>
                </div>
            `;
        }
        
        content += '</div>';
        
        modalContent.innerHTML = content;
        modal.classList.remove('hidden');
        
        // 防止页面滚动
        document.body.style.overflow = 'hidden';
    }

    /**
     * 关闭模态框
     */
    closeModal() {
        const modal = document.getElementById('dateModal');
        modal.classList.add('hidden');
        
        // 恢复页面滚动
        document.body.style.overflow = '';
    }
}

// 页面加载完成后初始化日历
document.addEventListener('DOMContentLoaded', () => {
    new SmartCalendar();
});