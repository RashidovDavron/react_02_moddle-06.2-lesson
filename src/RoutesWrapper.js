import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';

import HomePage from './components/HomePage/HomePage';
import LoginPage from './components/LoginPage/LoginPage';
import DashboardTemplate from './components/Dashboard/Dashboard';
import ArizalarPage from './components/ArizalarPage/ArizalarPage';
import YetkazilganlarPage from './components/YetkazilganlarPage/YetkazilganlarPage';
import StatistikaPage from './components/StatistikaPage/StatistikaPage';
import Qoshish from './components/Qoshish/Qoshish';
import FoydalanuvchilarPage from './components/FoydalanuvchilarPage/FoydalanuvchilarPage';
import Page404 from './components/404Page/Page404';

export default function RoutesWrapper() {
    const isLogin = useSelector(state => state.auth.isLogin);

    return (
        <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/login' element={<LoginPage />} />

            {isLogin && (
                <Route path='dashboard' element={<DashboardTemplate />}>
                    <Route index element={<h2 className='text-center'>“Xush kelibsiz, Admin paneliga!”</h2>} />
                    <Route path='arizalar' element={<ArizalarPage />} />
                    <Route path='yetkazilganlar' element={<YetkazilganlarPage />} />
                    <Route path='statistika' element={<StatistikaPage />} />
                    <Route path='qoshish' element={<Qoshish />} />
                    <Route path='foydalanuvchilar' element={<FoydalanuvchilarPage />} />
                </Route>
            )}

            <Route path='*' element={<Page404 />} />
        </Routes>
    );
}
