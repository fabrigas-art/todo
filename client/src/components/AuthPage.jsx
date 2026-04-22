import { useState } from 'react';
import Login from './Login';
import Register from './Register';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleAuth = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Todo App</h1>
        {isLogin ? (
          <Login onToggle={toggleAuth} />
        ) : (
          <Register onToggle={toggleAuth} />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
