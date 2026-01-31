import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useDashboardData() {
    const [data, setData] = useState({
        totalCompanies: 0,
        byType: [],
        byCategory: [],
        recent: [],
        loading: true,
        error: null
    })

    useEffect(() => {
        async function fetchData() {
            try {
                const { count, error: countError } = await supabase
                    .from('companies')
                    .select('*', { count: 'exact', head: true })

                const { data: recent, error: recentError } = await supabase
                    .from('companies')
                    .select('company_id, name, logo_url, category, company_type')
                    .order('company_id', { ascending: false })
                    .limit(5)

                const { data: all, error: typeError } = await supabase
                    .from('companies')
                    .select('company_type, category')

                if (countError || recentError || typeError) throw countError || recentError || typeError

                const types = all.reduce((acc, curr) => {
                    acc[curr.company_type] = (acc[curr.company_type] || 0) + 1
                    return acc
                }, {})

                const categories = all.reduce((acc, curr) => {
                    acc[curr.category] = (acc[curr.category] || 0) + 1
                    return acc
                }, {})

                setData({
                    totalCompanies: count,
                    byType: Object.entries(types).map(([name, value]) => ({ name, value })),
                    byCategory: Object.entries(categories).map(([name, value]) => ({ name, value })),
                    recent: recent,
                    loading: false,
                    error: null
                })
            } catch (err) {
                setData(prev => ({ ...prev, loading: false, error: err.message }))
            }
        }

        fetchData()
    }, [])

    return data
}
