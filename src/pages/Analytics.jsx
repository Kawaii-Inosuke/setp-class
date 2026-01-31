import { useAnalyticsData } from '../hooks/useAnalytics'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts'

const COLORS = ['#1a73e8', '#34a853', '#fbbc04', '#ea4335', '#a142f4', '#24c1e0']

function Analytics() {
    const { distribution, techStack, remote, loading, error } = useAnalyticsData()

    if (loading) return <div className="page-container">Generating analytical aggregate view...</div>
    if (error) return <div className="page-container">Error: {error}</div>

    return (
        <div className="page-container">
            <div className="grid grid-cols-2">
                <div className="card">
                    <h2 className="card-title">Industry Distribution (Top Sectors)</h2>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={distribution} layout="vertical" margin={{ left: 40, right: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#eee" />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    fontSize={11}
                                    width={140}
                                    tick={{ fill: '#5f6368' }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{ fill: '#f1f3f4' }}
                                />
                                <Bar dataKey="value" fill="#1a73e8" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card">
                    <h2 className="card-title">Top Technologies in Use</h2>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={techStack} layout="vertical" margin={{ left: 40, right: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#eee" />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    fontSize={11}
                                    width={140}
                                    tick={{ fill: '#5f6368' }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{ fill: '#f1f3f4' }}
                                />
                                <Bar dataKey="value" fill="#34a853" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2 className="card-title">Remote vs Onsite Policy</h2>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={remote}
                                    innerRadius={80}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    {remote.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={['#34a853', '#fbbc04', '#ea4335'][index % 3]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card" style={{ background: '#fcfcfc' }}>
                    <h2 className="card-title" style={{ color: '#5f6368', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ width: '8px', height: '8px', background: '#1a73e8', borderRadius: '50%' }}></span>
                        Advanced Insights Roadmap
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { title: 'Skill Trend Shifts', desc: 'Longitudinal analysis of technology adoption versus academic curriculum.' },
                            { title: 'Outcome Correlations', desc: 'Mapping student performance to recruitment success in specific categories.' },
                            { title: 'Innovation Impact', desc: 'Categorization of companies by research involvement and R&D depth.' }
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '16px', background: 'white', border: '1px solid #eee', borderRadius: '8px', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '4px', background: '#f1f3f4' }}></div>
                                <div style={{ fontWeight: 600, fontSize: '14px', color: '#202124' }}>{item.title}</div>
                                <div style={{ fontSize: '13px', color: '#5f6368', marginTop: '4px', lineHeight: '1.4' }}>{item.desc}</div>
                                <div style={{ marginTop: '8px', fontSize: '10px', color: '#1a73e8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Coming in Phase 2</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Analytics
