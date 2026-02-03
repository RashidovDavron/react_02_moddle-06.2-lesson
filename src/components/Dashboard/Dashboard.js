import React, { useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ListGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCheckCircle,
    faUserCircle
} from '@fortawesome/free-regular-svg-icons';
import {
    faBars,
    faChartLine,
    faPlus,
    faSignOutAlt,
    faSync,
    faUsers
} from '@fortawesome/free-solid-svg-icons';
import DashboardTemplateWrapper from './DashboardTemplateWrapper';
import { LOGOUT } from '../../redux/types';

// 🔹 Sidebar linklar
const links = [
    { to: "/dashboard/arizalar", name: "Arizalar", icon: faSync, title: "Yetib kelgan arizalarni kuzatishingiz mumkin" },
    { to: "/dashboard/yetkazilganlar", name: "Yetkazilganlar", icon: faCheckCircle, title: "Yetkazilgan taomlar ro’yxati bilan tanishing" },
    { to: "/dashboard/statistika", name: "Statistika", icon: faChartLine, title: "Diagrammalar bilan ishlangan statistika" },
    { to: "/dashboard/qoshish", name: "Qo'shish", icon: faPlus, title: "Yangi taom qo’shish" },
    { to: "/dashboard/foydalanuvchilar", name: "Foydalanuvchilar", icon: faUsers, title: "Rollarni biriktirishingiz mumkin" },
];

export default function DashboardTemplate() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 🔹 Redux'dan login holatini olish
    const isLogin = useSelector(state => state.auth.isLogin);

    // 🔹 Agar foydalanuvchi login qilmagan bo'lsa, asosiy sahifaga yo'naltirish
    useEffect(() => {
        if (!isLogin) {
            navigate("/");
        }
    }, [isLogin, navigate]);

    // 🔹 Logout funksiyasi
    const handleLogout = () => {
        dispatch({ type: LOGOUT });
        navigate("/");
    };

    return (
        <DashboardTemplateWrapper>
            {/* Sidebar */}
            <aside className="p-3 sidebar">
                <div className="d-flex justify-content-center flex-column">
                    <NavLink to="/" className="d-flex justify-content-center align-items-center mb-4">
                        <img
                            src="https://static.tildacdn.one/tild3763-3531-4631-a638-653263613536/noroot.png"
                            alt="logo"
                            className="d-block"
                        />
                    </NavLink>

                    <ListGroup as="ul">
                        {links.map((link, index) => (
                            <ListGroup.Item as="li" key={index} className="p-0">
                                <NavLink
                                    to={link.to}
                                    className={({ isActive }) =>
                                        `nav-link p-2 ${isActive ? "active" : ""}`
                                    }
                                >
                                    <div className="d-flex align-items-center gap-3">
                                        <FontAwesomeIcon icon={link.icon} />
                                        <div className="d-flex flex-column">
                                            <span>{link.name}</span>
                                            <small className="text-muted">{link.title}</small>
                                        </div>
                                    </div>
                                </NavLink>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                </div>
            </aside>

            {/* Right side */}
            <div className="rightSide">
                <header className="p-3 shadow d-flex justify-content-between align-items-center">
                    <FontAwesomeIcon icon={faBars} />
                    <span className="d-flex align-items-center gap-2">
                        <FontAwesomeIcon icon={faUserCircle} /> Axror
                        <button className="btn" onClick={handleLogout}>
                            <FontAwesomeIcon icon={faSignOutAlt} /> Chiqish
                        </button>
                    </span>
                </header>

                <main className="p-3">
                    <Outlet />
                </main>
            </div>
        </DashboardTemplateWrapper>
    );
}
