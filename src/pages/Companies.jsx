import { Link } from 'react-router-dom'
import { useCompanies, useFilterOptions } from '../hooks/useCompanies'
import { Search, MapPin, Users, Briefcase } from 'lucide-react'

function Companies() {
    const { data, loading, error, filters, setFilters } = useCompanies()
    const { types, categories, sizes } = useFilterOptions()

    return (
        <div className="page-container">
            <div className="filters card">
                <div style={{ display: 'flex', gap: '12px', flex: 1 }}>
                    <select
                        className="filter-select"
                        value={filters.type}
                        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    >
                        <option value="">All Types</option>
                        {types.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <select
                        className="filter-select"
                        value={filters.category}
                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    >
                        <option value="">All Categories</option>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select
                        className="filter-select"
                        value={filters.size}
                        onChange={(e) => setFilters({ ...filters, size: e.target.value })}
                    >
                        <option value="">All Sizes</option>
                        {sizes.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <input
                        type="text"
                        className="filter-select"
                        placeholder="Search Country..."
                        value={filters.country}
                        onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                    />
                </div>
            </div>

            {loading ? (
                <div>Loading companies...</div>
            ) : error ? (
                <div>Error: {error}</div>
            ) : (
                <div className="grid grid-cols-3">
                    {data.map((company) => (
                        <Link key={company.company_id} to={`/companies/${company.company_id}`} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', transition: 'box-shadow 0.2s' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <div style={{ width: '48px', height: '48px', border: '1px solid #eee', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa' }}>
                                    <Building2 size={24} color="#5f6368" />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>{company.name}</h3>
                                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{company.category}</div>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Briefcase size={14} />
                                    <span>{company.company_type}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Users size={14} />
                                    <span>{company.employee_size}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', gridColumn: 'span 2' }}>
                                    <MapPin size={14} />
                                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{company.headquarters_address}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

import { Building2 } from 'lucide-react'
export default Companies
