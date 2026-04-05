import React from "react"
const RISK_CONFIG = {
  low: { label: 'Низкий', color: '#4caf50' },
  medium: { label: 'Средний', color: '#ff9800' },
  high: { label: 'Высокий', color: '#f44336' }
}

export default function Result({data}){
    const {riskLevel = 'medium', stay_probability = 0, churn_probability = 0, prediction } = data 
    const {label, color} = RISK_CONFIG[riskLevel]

    return (
        <div className="result">
        <h2>📊 Результат</h2>
        
        <div className="risk-badge" style={{ background: color }}>
            🎯 Риск ухода: {label}
        </div>

        <div className="probabilities">
            <div>
            <span>✅ Клиент останется:</span>
            <div className="bar">
                <div className="fill stay" style={{ width: `${stay_probability * 100}%` }} />
            </div>
            <strong>{(stay_probability * 100).toFixed(1)}%</strong>
            </div>

            <div>
            <span>❌ Клиент уйдёт:</span>
            <div className="bar">
                <div className="fill churn" style={{ width: `${churn_probability * 100}%` }} />
            </div>
            <strong>{(churn_probability * 100).toFixed(1)}%</strong>
            </div>
        </div>

        {prediction === 1 
            ? <p className="warning">⚠️ Рекомендуется удержание</p>
            : <p className="success">✅ Клиент лоялен</p>
        }
        </div>
    )
}