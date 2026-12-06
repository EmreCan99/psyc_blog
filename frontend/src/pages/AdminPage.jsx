import { useState, useEffect } from 'react';

import AdminLogin from "../components/admin/AdminLogin.jsx"
import AdminPanel from "../components/admin/AdminPanel.jsx"


export default function AdminPage(props) {

    const [isAutenticated, setIsAutenticated] = useState(false)


    function backHome() {
        props.setIsAdminPageOpen(false)
    }

    function onLogin() {
        setIsAutenticated(true)
    }

    function onLogout() {
        setIsAutenticated(false)
    }

    return (
        <div id="Admin-shell" className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
            {!isAutenticated ?
                <AdminLogin backHome={backHome} onLogin={onLogin} />
                : <AdminPanel onLogout={onLogout} />}


        </div>
    );
}