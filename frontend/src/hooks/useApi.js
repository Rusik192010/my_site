import axios from 'axios'
import { useEffect, useState } from 'react'

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: { 'Accept': 'application/json' },
    timeout: 5000
})

const useApi = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [items, setItems] = useState([])

    const getItems = async () => {
        try {
            setError('')
            setLoading(true)
            const response = await api.get('/products/')

            setItems(response.data)
        } catch(err) {
            setError(`Error: ${err}`)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getItems()
    }, [])

    return {
        loading,
        items,
        error
    }
}

export default useApi
