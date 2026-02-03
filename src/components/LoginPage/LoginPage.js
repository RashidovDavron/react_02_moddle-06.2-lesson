import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import LoginPageWrapper from './LoginPageWrapper';
import { LOGIN } from '../../redux/types'; // biz Redux action type ishlatamiz

export default function LoginPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = () => {
        // Redux orqali login holatini o‘rnatamiz
        dispatch({ type: LOGIN });
        navigate("/dashboard");
    };

    return (
        <LoginPageWrapper>
            <h1 className='display-1'>Sign In</h1>
            <button className='btn btn-primary' onClick={handleLogin}>
                Sign In
            </button>
        </LoginPageWrapper>
    );
}
