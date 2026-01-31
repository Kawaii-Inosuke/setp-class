import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useCompanies() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [filters, setFilters] = useState({
        type: '',
        category: '',
        size: '',
        country: ''
    })

    useEffect(() => {
        async function fetchCompanies() {
            setLoading(true)
            try {
                let query = supabase.from('companies').select('*')

                if (filters.type) query = query.eq('company_type', filters.type)
                if (filters.category) query = query.eq('category', filters.category)
                if (filters.size) query = query.eq('employee_size', filters.size)
                if (filters.country) query = query.ilike('operating_countries', `%${filters.country}%`)

                const { data, error } = await query
                if (error) throw error
                setData(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchCompanies()
    }, [filters])

    return { data, loading, error, filters, setFilters }
}

export function useFilterOptions() {
    const [options, setOptions] = useState({ types: [], categories: [], sizes: [] })

    useEffect(() => {
        async function fetchMeta() {
            const { data } = await supabase.from('companies').select('company_type, category, employee_size')
            if (data) {
                const types = [...new Set(data.map(i => i.company_type).filter(Boolean))]
                const categories = [...new Set(data.map(i => i.category).filter(Boolean))]
                const sizes = [...new Set(data.map(i => i.employee_size).filter(Boolean))]
                setOptions({ types, categories, sizes })
            }
        }
        fetchMeta()
    }, [])

    return options
}
