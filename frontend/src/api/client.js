const API_URL = 'http://localhost:8000'

export const api = {
    getColumns: async () => {
        const res = await fetch(`${API_URL}/columns`)
        if (!res.ok) throw new Error('Ощибка загрузки модели')
        return res.json()
    },

    predict: async (profile) => {
        const numeric = profile.map(v => {
            const num = parseFloat(v)
            return (v === '' || isNaN(num)) ? 0 : num
        })

        const res = await fetch(`${API_URL}/predict`, {
            method: 'POST',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify({profile: numeric})
        })

        if (!res.ok){
            const err = await res.json()
            throw new Error(err.detail || 'Ошибка предсказания')
        }
        return res.json()
    }
}