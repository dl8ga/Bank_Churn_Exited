import React from "react"
export default function ProfileForm({columns, profile,onChange}){
    return (
        <form className="profile-form">
            {columns.map((col, idx) => {
                const label = typeof col === 'string'
                    ? col
                    : col?.name || col?.column_name || col?.key || JSON.stringify(col)
                
                return (
                    <div key={idx} className="form-group">
                        <label htmlFor={`input-${idx}`}>{label}</label>
                        <input
                            type = "number"
                            step="any"
                            id={`input-${idx}`}
                            value={profile[idx] || ''}
                            onChange = {(e) => onChange(idx, e.target.value)}
                            required
                            />
                    </div>
                )
            })} 
        </form>
    )
}