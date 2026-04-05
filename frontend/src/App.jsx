import React from "react";
import { useState  } from "react";
import { api } from "./api/client";
import ProfileForm from "./components/ProfileForm";
import Result from "./components/Result";
import Loading from "./components/Loading";
function App() {
    const [columns, setColumns] = useState([])
    const [profile, setProfile] = useState([])
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const loadModel = async() => {
        try{
            const data = await api.getColumns()
            setColumns(data.columns)
            setProfile(new Array(data.columns.length).fill(''))
            setError('')
        }catch (err) {
            setError(err.message)
            setTimeout(() => setError(''), 5000)
        }
    }

    const handleProfileChange = (idx, value) => {
        setProfile(prev => {
            const next = [...prev]
            next[idx] = value
            return next
        })
    }

    const predict = async () => {
        setLoading(true)
        setError('')
        setResult(null)

        try{
            const data = await api.predict(profile)
            setResult(data)
        } catch (err) {
            setError(err.message)
            setTimeout(() => setError(''), 5000)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="app">
        <h1>🔍 Анализ риска ухода клиента</h1>

        {!columns.length ? (
            <button onClick={loadModel} className="primary-btn">
            📥 Загрузить модель
            </button>
        ) : (
            <>
            <ProfileForm 
                columns={columns} 
                profile={profile} 
                onChange={handleProfileChange} 
            />
            <button onClick={predict} disabled={loading} className="primary-btn">
                🔍 Анализировать
            </button>
            </>
        )}

        {error && <div className="error">❌ {error}</div>}
        {loading && <Loading />}
        {result && <Result data={result} />}
        </div>
    )
}

export default App