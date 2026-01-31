import { useDashboardData } from '../hooks/useDashboardData'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import { Building, Layers, Info } from 'lucide-react'

const COLORS = ['#1a73e8', '#34a853', '#fbbc04', '#ea4335', '#a142f4', '#24c1e0']

function Dashboard() {
    const { totalCompanies, byType, byCategory, recent, loading, error } = useDashboardData()

    if (loading) return <div className="page-container">Loading system overview...</div>
    if (error) return <div className="page-container">Error: {error}</div>

    return (
        <div className="page-container">
            <div className="grid grid-cols-4">
                <div className="card">
                    <div className="stat-label">Total Companies</div>
                    <div className="stat-value">{totalCompanies}</div>
                </div>
                <div className="card" style={{ opacity: 0.6 }}>
                    <div className="stat-label">Student Records</div>
                    <div className="stat-value">Coming Soon</div>
                </div>
                <div className="card" style={{ opacity: 0.6 }}>
                    <div className="stat-label">Skill Datasets</div>
                    <div className="stat-value">Coming Soon</div>
                </div>
                <div className="card" style={{ opacity: 0.6 }}>
                    <div className="stat-label">System State</div>
                    <div className="stat-value">Operational</div>
                </div>
            </div>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2 className="card-title">Distribution by Type</h2>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={byType}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {byType.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ marginTop: '16px', fontSize: '12px' }}>
                        {byType.map((t, i) => (
                            <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                <div style={{ width: '12px', height: '12px', background: COLORS[i % COLORS.length], borderRadius: '2px' }}></div>
                                <span>{t.name}: {t.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <h2 className="card-title">Top Categories</h2>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={byCategory.slice(0, 6)} layout="vertical">
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={100} fontSize={12} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#1a73e8" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2 className="card-title">Recently Added</h2>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Category</th>
                                <th>Type</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recent.map((c) => (
                                <tr key={c.company_id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f3f4', borderRadius: '4px', flexShrink: 0 }}>
                                                <Building size={14} color="#5f6368" />
                                            </div>
                                            <span style={{ fontWeight: 500 }}>{c.name}</span>
                                        </div>
                                    </td>
                                    <td>{c.category}</td>
                                    <td>{c.company_type}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card" style={{ background: '#f8f9fa', borderStyle: 'dashed' }}>
                    <h2 className="card-title" style={{ color: '#5f6368' }}>Coming Soon</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '4px', border: '1px solid #dadce0' }}>
                            <div style={{ fontWeight: 500, fontSize: '14px' }}>Employability Snapshot</div>
                            <div style={{ fontSize: '12px', color: '#5f6368', marginTop: '4px' }}>
                                Requires integration with student & skill datasets to calculate readiness.
                            </div>
                        </div>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '4px', border: '1px solid #dadce0' }}>
                            <div style={{ fontWeight: 500, fontSize: '14px' }}>Skill Readiness</div>
                            <div style={{ fontSize: '12px', color: '#5f6368', marginTop: '4px' }}>
                                Will provide gap analysis based on current curriculum vs industry needs.
                            </div>
                        </div>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '4px', border: '1px solid #dadce0' }}>
                            <div style={{ fontWeight: 500, fontSize: '14px' }}>Personalized Focus Areas</div>
                            <div style={{ fontSize: '12px', color: '#5f6368', marginTop: '4px' }}>
                                AI-driven recommendations for specific student cohorts.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
