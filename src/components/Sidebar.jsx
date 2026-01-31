import { NavLink } from 'react-router-dom'
import {
    LayoutDashboard,
    Building2,
    GraduationCap,
    BarChart3,
    Lightbulb
} from 'lucide-react'

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard', enabled: true },
    { path: '/companies', icon: Building2, label: 'Companies', enabled: true },
    { path: '/skills', icon: GraduationCap, label: 'Skills', enabled: false },
    { path: '/analytics', icon: BarChart3, label: 'Analytics', enabled: true },
    { path: '/innovation', icon: Lightbulb, label: 'Innovation', enabled: false },
]

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-text">
                    SRM <span className="logo-accent">DCC</span>
                </div>
            </div>
            <nav className="nav-links">
                {navItems.map((item) => (
                    item.enabled ? (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ) : (
                        <div key={item.path} className="nav-item disabled" title="Coming Soon">
                            <item.icon size={20} />
                            <span>{item.label}</span>
                            <span className="nav-badge">SOON</span>
                        </div>
                    )
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar
