import React from "react"
export default function Loading({ text = ' Анализ...'}){
    return <div className="loading">{text}</div>
}