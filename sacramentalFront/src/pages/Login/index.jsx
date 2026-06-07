import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SacramentalContext } from '../../context/SacramentalContext';
import { Lock, User, Eye, EyeOff, ArrowLeft, Church } from 'lucide-react';
import styles from './styles.module.css';
import CardPadrao from '../../components/CardPadrao';

export default function Login() {
  const { login, eAdmin } = useContext(SacramentalContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);


  useEffect(() => {
    if (eAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [eAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const success = login(username, password);
      setIsLoading(false);
      if (success) {
        navigate('/admin');
      } else {
        setError('Usuário ou senha incorretos. Dica: use "bispado" e "ala123".');
      }
    }, 1000);
  };

  return (
    <div className={styles.wrapper}>
      <Link to="/" className={styles.backButton}>
        <ArrowLeft size={18} />
        <span>Voltar ao Portal</span>
      </Link>

      <CardPadrao
        titulo="Portal Sacramental"
        subtitulo="Área Restrita do Bispado e Secretários"
        icone={Church}
        variante="igreja"
        className={styles.loginCard}
      >

        {error && (
          <div className={styles.errorMessage}>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="username" className={styles.label}>Usuário</label>
            <div className={styles.inputWrapper}>
              <User className={styles.inputIcon} size={18} />
              <input
                id="username"
                type="text"
                className={styles.input}
                placeholder="Ex: bispado"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.label}>Senha</label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.inputIcon} size={18} />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className={styles.input}
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className={styles.togglePassword}
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`${styles.submitBtn} ${isLoading ? styles.loading : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Autenticando...' : 'Acessar Painel'}
          </button>
        </form>

        <div className={styles.footer}>
          <p>Ala Taubaté 1</p>
          <span className={styles.footerTip}>Dica de teste: usuário "bispado" / senha "ala123"</span>
        </div>
      </CardPadrao>
    </div>
  );
}
