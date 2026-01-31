import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { Search, ChevronRight } from 'lucide-react'
import { supabase } from '../lib/supabase'

function Header() {
    const location = useLocation()
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState([])
    const [showResults, setShowResults] = useState(false)
    const searchRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowResults(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    useEffect(() => {
        const searchCompanies = async () => {
            if (searchQuery.length < 2) {
                setSearchResults([])
                return
            }
            const { data } = await supabase
                .from('companies')
                .select('company_id, name, logo_url')
                .ilike('name', `%${searchQuery}%`)
                .limit(5)
            setSearchResults(data || [])
        }
        const timeoutId = setTimeout(searchCompanies, 300)
        return () => clearTimeout(timeoutId)
    }, [searchQuery])

    const getBreadcrumbs = () => {
        const path = location.pathname
        const parts = path.split('/').filter(Boolean)

        if (parts.length === 0) return [{ label: 'Dashboard', path: '/' }]

        const crumbs = []
        if (parts[0] === 'companies') {
            crumbs.push({ label: 'Companies', path: '/companies' })
            if (parts[1]) crumbs.push({ label: 'Detail View', path: location.pathname, active: true })
        } else {
            crumbs.push({ label: parts[0].charAt(0).toUpperCase() + parts[0].slice(1), path: location.pathname })
        }
        return crumbs
    }

    return (
        <header className="header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 400, color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>SRM DCC</span>
                {getBreadcrumbs().map((crumb, index) => (
                    <div key={crumb.path} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ChevronRight size={16} />
                        <Link
                            to={crumb.path}
                            style={{
                                color: crumb.active ? 'var(--text-primary)' : 'inherit',
                                fontWeight: crumb.active ? 600 : 400,
                                pointerEvents: crumb.active ? 'none' : 'auto'
                            }}
                        >
                            {crumb.label}
                        </Link>
                    </div>
                ))}
            </div>

            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div ref={searchRef} style={{ position: 'relative' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: '#f1f3f4',
                        borderRadius: '8px',
                        padding: '8px 16px',
                        width: '400px',
                        transition: 'background 0.2s, box-shadow 0.2s'
                    }}
                        className="search-bar-container"
                    >
                        <Search size={18} color="#5f6368" />
                        <input
                            type="text"
                            placeholder="Search companies, technologies, or sectors..."
                            style={{ border: 'none', background: 'transparent', outline: 'none', marginLeft: '12px', width: '100%', fontSize: '14px', color: 'var(--text-primary)' }}
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value)
                                setShowResults(true)
                            }}
                            onFocus={() => setShowResults(true)}
                        />
                    </div>

                    {showResults && searchResults.length > 0 && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            right: 0,
                            marginTop: '4px',
                            background: 'white',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                            border: '1px solid #eee',
                            zIndex: 1000,
                            padding: '8px 0'
                        }}>
                            {searchResults.map(result => (
                                <div
                                    key={result.company_id}
                                    onClick={() => {
                                        navigate(`/companies/${result.company_id}`)
                                        setShowResults(false)
                                        setSearchQuery('')
                                    }}
                                    style={{
                                        padding: '8px 16px',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        transition: 'background 0.1s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = '#f1f3f4'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                    <div style={{ padding: '4px', background: '#f8f9fa', borderRadius: '4px', border: '1px solid #eee' }}>
                                        <Search size={14} color="#5f6368" />
                                    </div>
                                    <span style={{ fontSize: '14px', color: '#202124' }}>{result.name}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', padding: '6px 12px', background: '#e8f0fe', color: '#1a73e8', borderRadius: '4px', fontWeight: 500 }}>
                    Phase 1: Analytics
                </div>
            </div>
        </header>
    )
}

export default Header
