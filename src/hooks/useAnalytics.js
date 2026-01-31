import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useAnalyticsData() {
    const [data, setData] = useState({
        distribution: [],
        techStack: [],
        culture: [],
        remote: [],
        loading: true,
        error: null
    })

    useEffect(() => {
        async function fetchData() {
            try {
                const { data: companies } = await supabase.from('companies').select('company_type, category')
                const { data: tech } = await supabase.from('company_technologies').select('tech_stack')
                const { data: logistics } = await supabase.from('company_logistics').select('remote_policy_details')
                const { data: culture } = await supabase.from('company_culture').select('diversity_inclusion_score, manager_quality, psychological_safety')

                // Distribution
                const distMap = companies.reduce((acc, curr) => {
                    const cat = curr.category || 'Uncategorized'
                    acc[cat] = (acc[cat] || 0) + 1
                    return acc
                }, {})

                const total = companies.length
                let distribution = Object.entries(distMap)
                    .map(([name, value]) => ({ name, value }))
                    .sort((a, b) => b.value - a.value)

                // Grouping small slices
                if (distribution.length > 8) {
                    const main = distribution.slice(0, 8)
                    const othersValue = distribution.slice(8).reduce((sum, item) => sum + item.value, 0)
                    distribution = [...main, { name: 'Other Industries', value: othersValue }]
                }

                // Tech Stack
                const stacks = tech.reduce((acc, curr) => {
                    if (curr.tech_stack) {
                        curr.tech_stack.split(',').forEach(s => {
                            const cleaned = s.trim()
                            acc[cleaned] = (acc[cleaned] || 0) + 1
                        })
                    }
                    return acc
                }, {})

                // Remote vs Onsite
                const remoteCounts = logistics.reduce((acc, curr) => {
                    const policy = curr.remote_policy_details?.toLowerCase() || ''
                    if (policy.includes('remote') || policy.includes('wfh')) acc.Remote++
                    else if (policy.includes('hybrid')) acc.Hybrid++
                    else acc.Onsite++
                    return acc
                }, { Remote: 0, Hybrid: 0, Onsite: 0 })

                setData({
                    distribution: distribution,
                    techStack: Object.entries(stacks).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([name, value]) => ({ name, value })),
                    remote: Object.entries(remoteCounts).map(([name, value]) => ({ name, value })),
                    culture: culture,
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
