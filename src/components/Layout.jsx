import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

function Layout() {
    return (
        <div className="layout">
            <Sidebar />
            <div className="main-content">
                <Header />
                <main>
                    <Outlet />
                </main>
                <footer className="footer">
                    <p>This platform itself is built by students under structured training programs.</p>
                    <p>Reference: Talenciaglobal</p>
                    <p style={{ marginTop: '8px', opacity: 0.7 }}>SRM DCC – Career Operating System</p>
                </footer>
            </div>
        </div>
    )
}

export default Layout
