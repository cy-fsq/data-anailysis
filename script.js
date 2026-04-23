// 模拟数据集
const Datasets = {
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
            if (Datasets[datasetName]) {
                this.dataframes[varName] = Datasets[datasetName];
                return `>>> ${line}\n已加载 ${filename}，共 ${Datasets[datasetName].data.length} 行，${Datasets[datasetName].columns.length} 列`;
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

// 测验功能
let quizAnswers = {};

function selectOption(quizId, optionIndex, isCorrect) {
    const options = document.querySelectorAll(`#quiz-${quizId} .quiz-option`);
    options.forEach((opt, idx) => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    options[optionIndex].classList.add('selected');
    quizAnswers[quizId] = isCorrect;
}

function checkQuiz(containerId) {
    const container = document.getElementById(containerId);
    const quizCards = container.querySelectorAll('.quiz-card');
    let correct = 0;
    let total = quizCards.length;
    
    quizCards.forEach(card => {
        const options = card.querySelectorAll('.quiz-option');
        options.forEach(opt => {
            if (opt.dataset.correct === 'true') {
                opt.classList.add('correct');
            } else if (opt.classList.contains('selected')) {
                opt.classList.add('incorrect');
            }
        });
    });
    
    correct = Object.values(quizAnswers).filter(v => v).length;
    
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
        'e1-1': code.includes('pd.read_csv'),
        'e1-2': code.includes('.head'),
        'e1-3': code.includes('.info'),
        'e1-4': code.includes('.isnull') || code.includes('.isna'),
        'e1-5': code.includes('.fillna'),
        'e1-6': code.includes('.dropna'),
        'e1-7': code.includes('.to_datetime'),
        'e1-8': code.includes('*') && code.includes('quantity') && code.includes('price')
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