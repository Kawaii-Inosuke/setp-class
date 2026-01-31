import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useCompanyDetail(id) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchAll() {
            if (!id) return
            setLoading(true)
            try {
                const tables = [
                    'companies',
                    'company_brand_reputation',
                    'company_business',
                    'company_compensation',
                    'company_culture',
                    'company_financials',
                    'company_logistics',
                    'company_people',
                    'company_talent_growth',
                    'company_technologies'
                ]

                const results = await Promise.all(
                    tables.map(table => supabase.from(table).select('*').eq('company_id', id).single())
                )

                const combined = {}
                tables.forEach((table, index) => {
                    combined[table] = results[index].data
                })

                if (!combined.companies) throw new Error('Company not found')

                setData(combined)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchAll()
    }, [id])

    return { data, loading, error }
}
