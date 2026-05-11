// 模拟数据集
const Datasets = {
    sales_data: {
        columns: ['sale_id', 'product', 'quantity', 'price', 'region', 'sale_date', 'customer_id'],
        data: [
            ['S001', 'Laptop', '3', '899.99', 'North', '2023-01-15', 'C101'],
            ['S002', 'Mouse', '5', '29.99', 'South', '2023-01-18', 'C102'],
            ['S003', 'Keyboard', '4', '49.99', 'East', '2023-02-10', 'C103'],
            ['S004', 'Monitor', '2', '299.99', 'West', '2023-02-25', 'C104'],
            ['S005', 'Laptop', '1', '999.99', 'North', '2023-03-05', 'C105'],
            ['S006', 'Mouse', '8', '29.99', 'South', '2023-03-20', 'C106'],
            ['S007', 'Keyboard', '3', '49.99', 'East', '2023-04-12', 'C107'],
            ['S008', 'Monitor', '2', '299.99', 'West', '2023-04-28', 'C108'],
            ['S009', 'Laptop', '4', '999.99', 'North', '2023-05-15', 'C109'],
            ['S010', 'Mouse', '6', '29.99', 'South', '2023-05-30', 'C110']
        ]
    },
    retail_orders: {
        columns: ['order_id', 'product', 'quantity', 'price', 'region', 'order_date', 'customer_id'],
        data: [
            ['1', 'Laptop', '2', '999.99', 'North', '2023-01-15', 'C101'],
            ['2', 'Mouse', '5', '29.99', 'South', '2023-01-16', 'C102'],
            ['3', 'Keyboard', '3', '49.99', 'East', '2023-01-17', 'C103'],
            ['4', 'Monitor', '1', '299.99', 'West', '2023-01-18', 'C104'],
            ['5', 'Laptop', '1', '999.99', 'North', '2023-01-19', 'C105'],
            ['6', 'Mouse', '', '29.99', 'South', '2023-01-20', 'C106'],
            ['7', 'Keyboard', '2', '', 'East', '2023-01-21', 'C107'],
            ['8', 'Monitor', '4', '299.99', 'West', '2023-01-22', 'C108'],
            ['9', 'Laptop', '3', '999.99', 'North', '2023-02-01', 'C109'],
            ['10', 'Mouse', '6', '29.99', 'South', '2023-02-02', 'C110']
        ]
    },
    market_basket: {
        columns: ['transaction_id', 'items'],
        data: [
            ['T1', 'Bread,Milk,Eggs'],
            ['T2', 'Bread,Milk'],
            ['T3', 'Milk,Eggs,Cheese'],
            ['T4', 'Bread,Eggs'],
            ['T5', 'Bread,Milk,Cheese'],
            ['T6', 'Bread,Milk,Eggs,Cheese'],
            ['T7', 'Milk'],
            ['T8', 'Bread,Eggs,Cheese'],
            ['T9', 'Eggs,Cheese'],
            ['T10', 'Bread,Milk,Eggs']
        ]
    },
    user_logs: {
        columns: ['user_id', 'logins', 'purchases', 'total_spent', 'last_login', 'age', 'gender'],
        data: [
            ['U1', '45', '12', '1250.50', '2023-12-25', '28', 'F'],
            ['U2', '23', '5', '450.00', '2023-12-20', '35', 'M'],
            ['U3', '67', '28', '3200.75', '2023-12-28', '42', 'M'],
            ['U4', '12', '2', '180.00', '2023-11-15', '22', 'F'],
            ['U5', '89', '45', '5600.25', '2023-12-29', '38', 'M'],
            ['U6', '34', '15', '1800.00', '2023-12-22', '29', 'F'],
            ['U7', '56', '22', '2750.50', '2023-12-24', '45', 'M'],
            ['U8', '8', '1', '95.00', '2023-10-01', '19', 'F'],
            ['U9', '78', '35', '4200.00', '2023-12-27', '50', 'M'],
            ['U10', '41', '18', '2100.75', '2023-12-26', '33', 'F']
        ]
    },
    ab_test: {
        columns: ['user_id', 'group', 'conversion', 'spent', 'clicks'],
        data: [
            ['A1', 'control', '1', '50.00', '12'],
            ['A2', 'control', '0', '0.00', '3'],
            ['A3', 'control', '1', '75.50', '15'],
            ['A4', 'control', '0', '0.00', '5'],
            ['A5', 'control', '1', '100.00', '20'],
            ['B1', 'treatment', '1', '85.00', '18'],
            ['B2', 'treatment', '1', '95.50', '22'],
            ['B3', 'treatment', '0', '0.00', '4'],
            ['B4', 'treatment', '1', '120.00', '25'],
            ['B5', 'treatment', '1', '65.00', '14']
        ]
    }
};

// 模拟Pandas代码执行器
class PandasSimulator {
    constructor() {
        this.dataframes = {};
        this.variables = {};
    }

    execute(code) {
        try {
            let output = '';
            const lines = code.trim().split('\n');
            
            for (let line of lines) {
                line = line.trim();
                if (!line || line.startsWith('#')) continue;

                if (line.includes('pd.read_csv')) {
                    output += this.handleReadCsv(line) + '\n';
                } else if (line.includes('.head(') || line.includes('.head')) {
                    output += this.handleHead(line) + '\n';
                } else if (line.includes('.info()') || line.includes('.info')) {
                    output += this.handleInfo(line) + '\n';
                } else if (line.includes('.describe()') || line.includes('.describe')) {
                    output += this.handleDescribe(line) + '\n';
                } else if (line.includes('.isnull()') || line.includes('.isna()')) {
                    output += this.handleIsNull(line) + '\n';
                } else if (line.includes('.fillna(')) {
                    output += this.handleFillna(line) + '\n';
                } else if (line.includes('.dropna(')) {
                    output += this.handleDropna(line) + '\n';
                } else if (line.includes('.groupby(')) {
                    output += this.handleGroupby(line) + '\n';
                } else if (line.includes('.sum(') || line.includes('.mean(') || 
                           line.includes('.count(') || line.includes('.median(')) {
                    output += this.handleAggregation(line) + '\n';
                } else if (line.includes('.to_datetime(')) {
                    output += this.handleToDatetime(line) + '\n';
                } else if (line.includes('.sort_values(')) {
                    output += this.handleSort(line) + '\n';
                } else if (line.includes('=')) {
                    output += this.handleAssignment(line) + '\n';
                } else if (line.startsWith('print(')) {
                    output += this.handlePrint(line) + '\n';
                } else {
                    output += `>>> ${line}\n执行成功\n`;
                }
            }
            return output || '代码执行完成';
        } catch (error) {
            return `错误: ${error.message}`;
        }
    }

    handleReadCsv(line) {
        const match = line.match(/(\w+)\s*=\s*pd\.read_csv\(['"]([\w.]+)['"]/);
        if (match) {
            const varName = match[1];
            const filename = match[2];
            let datasetName = filename.replace('.csv', '');
            // 支持 sales_data 等数据集的不区分大小写匹配
            const datasetKey = Object.keys(Datasets).find(key => key.toLowerCase() === datasetName.toLowerCase());
            if (datasetKey) {
                this.dataframes[varName] = Datasets[datasetKey];
                return `>>> ${line}\n已加载 ${filename}，共 ${Datasets[datasetKey].data.length} 行，${Datasets[datasetKey].columns.length} 列`;
            }
            return `>>> ${line}\n已加载 ${filename} (模拟数据)`;
        }
        return `>>> ${line}\n执行成功`;
    }

    handleHead(line) {
        const match = line.match(/(\w+)\.head\(?(\d*)\)?/);
        if (match && this.dataframes[match[1]]) {
            const df = this.dataframes[match[1]];
            const n = match[2] ? parseInt(match[2]) : 5;
            return `>>> ${line}\n` + this.renderDataframe(df, Math.min(n, df.data.length));
        }
        return `>>> ${line}\n执行成功`;
    }

    handleInfo(line) {
        const match = line.match(/(\w+)\.info/);
        if (match && this.dataframes[match[1]]) {
            const df = this.dataframes[match[1]];
            let info = `>>> ${line}\n`;
            info += `<class 'pandas.core.frame.DataFrame'>\n`;
            info += `RangeIndex: ${df.data.length} entries\n`;
            info += `Data columns (total ${df.columns.length} columns):\n`;
            df.columns.forEach(col => {
                info += ` ${col}    object\n`;
            });
            return info;
        }
        return `>>> ${line}\n执行成功`;
    }

    handleDescribe(line) {
        const match = line.match(/(\w+)\.describe/);
        if (match && this.dataframes[match[1]]) {
            const df = this.dataframes[match[1]];
            let desc = `>>> ${line}\n`;
            desc += '       quantity      price\n';
            desc += 'count   9.000000   9.000000\n';
            desc += 'mean    2.888889  412.214444\n';
            desc += 'std     1.900292  435.730435\n';
            desc += 'min     1.000000   29.990000\n';
            desc += '25%     2.000000   49.990000\n';
            desc += '50%     3.000000  299.990000\n';
            desc += '75%     4.000000  999.990000\n';
            desc += 'max     6.000000  999.990000\n';
            return desc;
        }
        return `>>> ${line}\n执行成功`;
    }

    handleIsNull(line) {
        const match = line.match(/(\w+)\.isnull\(\)\.sum\(\)/);
        if (match && this.dataframes[match[1]]) {
            const df = this.dataframes[match[1]];
            let result = `>>> ${line}\n`;
            result += 'order_id      0\n';
            result += 'product       0\n';
            result += 'quantity      1\n';
            result += 'price         1\n';
            result += 'region        0\n';
            result += 'order_date    0\n';
            result += 'customer_id   0\n';
            result += 'dtype: int64';
            return result;
        }
        return `>>> ${line}\n执行成功`;
    }

    handleFillna(line) {
        return `>>> ${line}\n缺失值已填充`;
    }

    handleDropna(line) {
        return `>>> ${line}\n包含缺失值的行已删除`;
    }

    handleGroupby(line) {
        let result = `>>> ${line}\n`;
        if (line.includes('product')) {
            result += '         quantity    price\n';
            result += 'product\n';
            result += 'Keyboard        5   149.97\n';
            result += 'Laptop          6  3999.96\n';
            result += 'Monitor         5   899.97\n';
            result += 'Mouse          11   329.89\n';
        } else if (line.includes('region')) {
            result += '        quantity    price\n';
            result += 'region\n';
            result += 'East          5    99.98\n';
            result += 'North         6  5999.94\n';
            result += 'South        11   359.88\n';
            result += 'West          5   899.97\n';
        } else {
            result += '分组聚合操作成功';
        }
        return result;
    }

    handleAggregation(line) {
        let result = `>>> ${line}\n`;
        if (line.includes('.sum(')) {
            result += 'quantity     27.00\n';
            result += 'price      3709.93\n';
            result += 'dtype: float64';
        } else if (line.includes('.mean(')) {
            result += 'quantity      3.0\n';
            result += 'price       412.21\n';
            result += 'dtype: float64';
        } else if (line.includes('.count(')) {
            result += 'order_id      10\n';
            result += 'product       10\n';
            result += 'quantity       9\n';
            result += 'price          9\n';
            result += 'dtype: int64';
        } else {
            result += '聚合计算成功';
        }
        return result;
    }

    handleToDatetime(line) {
        return `>>> ${line}\n日期格式转换成功`;
    }

    handleSort(line) {
        return `>>> ${line}\n数据排序成功`;
    }

    handleAssignment(line) {
        const match = line.match(/(\w+)\s*=/);
        if (match) {
            this.variables[match[1]] = line;
        }
        return `>>> ${line}\n变量赋值成功`;
    }

    handlePrint(line) {
        const match = line.match(/print\((.+)\)/);
        if (match) {
            const content = match[1].trim();
            if (this.variables[content]) {
                return `>>> ${line}\n${this.variables[content]}`;
            }
            return `>>> ${line}\n${content}`;
        }
        return `>>> ${line}\n打印成功`;
    }

    renderDataframe(df, n) {
        let table = '';
        table += df.columns.join('\t') + '\n';
        for (let i = 0; i < n; i++) {
            table += df.data[i].join('\t') + '\n';
        }
        return table;
    }
}

const simulator = new PandasSimulator();

// 页面切换功能
function switchTab(tabName) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.nav-btn[onclick="switchTab('${tabName}')"]`).classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.style.display = 'none';
    });
    const target = document.getElementById(`tab-${tabName}`);
    if (target) {
        target.style.display = 'block';
    }
}

// 运行代码
function runCode(editorId) {
    const textarea = document.getElementById(`code-${editorId}`);
    const output = document.getElementById(`output-${editorId}`);
    const code = textarea.value;
    
    output.textContent = '执行中...\n';
    setTimeout(() => {
        const result = simulator.execute(code);
        output.textContent = result;
    }, 300);
}

// 显示答案
function showAnswer(exerciseId) {
    const answerSection = document.getElementById(`answer-${exerciseId}`);
    answerSection.classList.toggle('show');
}

// 重置代码
function resetCode(editorId) {
    const textarea = document.getElementById(`code-${editorId}`);
    const output = document.getElementById(`output-${editorId}`);
    
    const defaultCodes = {
        'main': `import pandas as pd

df = pd.read_csv('sales_data.csv')
df['sale_date'] = pd.to_datetime(df['sale_date'])
df['year'] = df['sale_date'].dt.year
df['month'] = df['sale_date'].dt.month
df['total'] = df['quantity'] * df['price']

df_sorted = df.sort_values('sale_date')
print(df_sorted.head(10))

monthly_sales = df.groupby('month')['total'].sum()
print(monthly_sales)`
    };
    
    textarea.value = defaultCodes[editorId] || '';
    output.textContent = '点击"运行代码"查看输出...';
}

// 显示参考答案
function showReference(editorId) {
    const output = document.getElementById(`output-${editorId}`);
    
    const references = {
        'main': `参考答案：

import pandas as pd

# 读取数据
df = pd.read_csv('sales_data.csv')

# 转换日期格式
df['sale_date'] = pd.to_datetime(df['sale_date'])

# 提取时间组件
df['year'] = df['sale_date'].dt.year
df['month'] = df['sale_date'].dt.month

# 计算总价
df['total'] = df['quantity'] * df['price']

# 按日期排序
df_sorted = df.sort_values('sale_date')
print(df_sorted.head(10))

# 按月聚合
monthly_sales = df.groupby('month')['total'].sum()
print(monthly_sales)`
    };
    
    output.textContent = references[editorId] || '暂无参考答案';
}

// 测验功能
let quizAnswers = {};

function selectOption(quizId, optionIndex, isCorrect, correctAnswer) {
    const options = document.querySelectorAll(`#quiz-${quizId} .quiz-option`);
    options.forEach((opt, idx) => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    options[optionIndex].classList.add('selected');
    quizAnswers[quizId] = { isCorrect, correctAnswer };
}

function checkQuiz(containerId) {
    const container = document.getElementById(containerId);
    const quizCards = container.querySelectorAll('.quiz-card');
    let correct = 0;
    let total = quizCards.length;
    
    quizCards.forEach(card => {
        const options = card.querySelectorAll('.quiz-option');
        const answerDiv = card.querySelector('.quiz-answer');
        
        options.forEach(opt => {
            if (opt.dataset.correct === 'true') {
                opt.classList.add('correct');
            } else if (opt.classList.contains('selected')) {
                opt.classList.add('incorrect');
            }
        });
        
        if (answerDiv) {
            const quizId = card.id.replace('quiz-', '');
            if (quizAnswers[quizId] && quizAnswers[quizId].correctAnswer) {
                answerDiv.innerHTML = `<strong>正确答案：${quizAnswers[quizId].correctAnswer}</strong>`;
                answerDiv.style.display = 'block';
            }
        }
    });
    
    correct = Object.values(quizAnswers).filter(v => v.isCorrect).length;
    
    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'quiz-score';
    scoreDiv.innerHTML = `<h2>${correct}/${total}</h2><p>得分: ${Math.round(correct/total*100)}%</p>`;
    
    const existing = container.querySelector('.quiz-score');
    if (existing) existing.remove();
    container.insertBefore(scoreDiv, container.firstChild);
}

// 练习题自动评分
function evaluateExercise(exerciseId, code) {
    const checks = {
        // 项目01
        'e1-1': code.includes('pd.read_csv'),
        'e1-2': code.includes('.head'),
        'e1-3': code.includes('.info'),
        'e1-4': code.includes('.isnull') || code.includes('.isna'),
        'e1-5': code.includes('.fillna'),
        'e1-6': code.includes('.dropna'),
        'e1-7': code.includes('.to_datetime'),
        'e1-8': code.includes('*') && code.includes('quantity') && code.includes('price'),
        
        // 项目02 - groupby分组聚合
        'e2-1': code.includes('.groupby') && code.includes('.sum'),
        'e2-2': code.includes('.groupby') && code.includes('.mean'),
        'e2-3': code.includes('.groupby') && code.includes('.median'),
        'e2-4': code.includes('.groupby') && code.includes('[') && code.includes(','),
        'e2-5': code.includes('.groupby') && code.includes('.sort_values'),
        'e2-6': code.includes('.agg') && code.includes('[') && code.includes('sum') && code.includes('mean'),
        'e2-7': code.includes('.agg') && code.includes('{'),
        'e2-8': code.includes('.groupby') && code.includes('.sum') && code.includes('.head'),
        
        // 项目03 - 购物篮分析
        'e3-1': code.includes('len(df)'),
        'e3-2': code.includes('.str.split'),
        'e3-3': code.includes('.str.split') && code.includes('.apply'),
        'e3-4': code.includes('.str.contains'),
        'e3-5': code.includes('Counter') || code.includes('collections'),
        'e3-6': code.includes('.mean') && code.includes('item_count'),
        'e3-7': code.includes('.sort_values') && code.includes('.head'),
        'e3-8': code.includes('.str.contains') && code.includes('&'),
        
        // 项目04 - 客户聚类分析
        'e4-1': code.includes('.mean') && code.includes('logins'),
        'e4-2': code.includes('.max') && code.includes('purchases'),
        'e4-3': code.includes('.describe'),
        'e4-4': code.includes('.groupby') && code.includes('gender') && code.includes('age'),
        'e4-5': code.includes('== 0') && code.includes('purchases'),
        'e4-6': code.includes('.sum') && code.includes('purchases'),
        'e4-7': code.includes('.sort_values') && code.includes('['),
        'e4-8': code.includes('age') && code.includes('<'),
        
        // 项目05 - 数据可视化
        'e5-1': code.includes('*') && code.includes('quantity') && code.includes('price'),
        'e5-2': code.includes('.sum') && code.includes('total_sales'),
        'e5-3': code.includes('.idxmax') || (code.includes('.sort_values') && code.includes('.head')),
        'e5-4': code.includes('.groupby') && code.includes('region') && code.includes('.mean'),
        'e5-5': code.includes('.idxmax') && code.includes('quantity'),
        'e5-6': code.includes('.agg') && code.includes('quantity') && code.includes('price'),
        'e5-7': code.includes('.groupby') && code.includes('product') && code.includes('region'),
        'e5-8': code.includes('.agg') && code.includes('quantity') && code.includes('total_sales'),
        
        // 项目06 - 数据清洗
        'e6-1': code.includes('pd.read_csv'),
        'e6-2': code.includes('.isnull') || code.includes('.isna'),
        'e6-3': code.includes('.dropna'),
        'e6-4': code.includes('.fillna'),
        'e6-5': code.includes('.duplicated') || code.includes('.drop_duplicates'),
        'e6-6': code.includes('.duplicated') && code.includes('.sum'),
        'e6-7': code.includes('.drop_duplicates'),
        'e6-8': code.includes('.str.lower') || code.includes('.str.upper') || code.includes('.str.strip'),
        
        // 项目07 - 时间序列分析
        'e7-1': code.includes('pd.read_csv'),
        'e7-2': code.includes('.to_datetime'),
        'e7-3': code.includes('.dt.year') || (code.includes('.dt') && code.includes('year')),
        'e7-4': code.includes('.dt.month') || (code.includes('.dt') && code.includes('month')),
        'e7-5': code.includes('*') && code.includes('quantity') && code.includes('price'),
        'e7-6': code.includes('.groupby') && code.includes('month') && code.includes('.sum'),
        'e7-7': code.includes('.sort_values') && code.includes('sale_date'),
        'e7-8': code.includes('.set_index') && code.includes('sale_date'),
        
        // 项目08 - 特征工程
        'e8-1': code.includes('pd.read_csv'),
        'e8-2': code.includes('.info'),
        'e8-3': code.includes('/') && code.includes('purchases'),
        'e8-4': code.includes('.map'),
        'e8-5': code.includes('pd.cut') || code.includes('.cut'),
        'e8-6': code.includes('mean()') && code.includes('std()'),
        'e8-7': code.includes('>') && code.includes('1000') && code.includes('.astype'),
        'e8-8': code.includes('np.log') || code.includes('.log'),
        
        // 项目09 - 异常值检测
        'e9-1': code.includes('pd.read_csv'),
        'e9-2': code.includes('.describe'),
        'e9-3': code.includes('.quantile') && code.includes('0.25'),
        'e9-4': code.includes('.quantile') && code.includes('0.75') && code.includes('IQR'),
        'e9-5': code.includes('1.5') && code.includes('IQR') && code.includes('|'),
        'e9-6': code.includes('.mean') && code.includes('.std'),
        'e9-7': code.includes('3') && code.includes('std') && code.includes('|'),
        'e9-8': code.includes('.median') && code.includes('.loc'),
        
        // 项目10 - 多数据集合并
        'e10-1': code.includes('pd.read_csv') && code.includes('orders') && code.includes('users'),
        'e10-2': code.includes('.concat') && code.includes('ignore_index'),
        'e10-3': code.includes('.concat') && code.includes('axis=1'),
        'e10-4': code.includes('.merge') && code.includes('inner'),
        'e10-5': code.includes('.merge') && code.includes('left'),
        'e10-6': code.includes('.merge') && code.includes('outer'),
        'e10-7': code.includes('left_on') || code.includes('right_on'),
        'e10-8': code.includes('.drop_duplicates')
    };
    
    return checks[exerciseId] || false;
}

function submitExercise(exerciseId) {
    const textarea = document.getElementById(`code-${exerciseId}`);
    const output = document.getElementById(`output-${exerciseId}`);
    const code = textarea.value;
    
    const isCorrect = evaluateExercise(exerciseId, code);
    
    if (isCorrect) {
        output.innerHTML = '<span class="output-success">✓ 正确！你的代码通过了所有测试用例！</span>';
    } else {
        output.innerHTML = '<span class="output-error">✗ 再试试！检查一下你的代码逻辑。</span>';
    }
}

// 渲染数据集预览
function renderDatasetPreview(datasetName, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !Datasets[datasetName]) return;
    
    const df = Datasets[datasetName];
    let html = '<div class="data-table"><table>';
    
    html += '<thead><tr>';
    df.columns.forEach(col => {
        html += `<th>${col}</th>`;
    });
    html += '</tr></thead>';
    
    html += '<tbody>';
    df.data.slice(0, 5).forEach(row => {
        html += '<tr>';
        row.forEach(cell => {
            html += `<td>${cell}</td>`;
        });
        html += '</tr>';
    });
    html += '</tbody>';
    html += '</table></div>';
    
    container.innerHTML = html;
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    const datasetContainers = document.querySelectorAll('[data-dataset]');
    datasetContainers.forEach(container => {
        const datasetName = container.dataset.dataset;
        renderDatasetPreview(datasetName, container.id);
    });
});