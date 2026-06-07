import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { SacramentalContext } from '../../context/SacramentalContext';
import { Shield, ArrowRight } from 'lucide-react';
import styles from './styles.module.css';

export default function Header() {
  const { eAdmin } = useContext(SacramentalContext);

  return (
    <header className={styles.navbar}>
      <div className={styles.navLogo}>
        <div className={styles.logoBadge}>SUD</div>
        <span className={styles.logoText}>Portal Sacramental</span>
      </div>
      <div className={styles.navActions}>
        {eAdmin ? (
          <div className={styles.adminBadge}>
            <Shield size={14} className={styles.adminBadgeIcon} />
            <span className={styles.adminBadgeText}>Painel Admin Ativo</span>
            <Link to="/admin" className={styles.adminLink}>
              Gerenciar <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <Link to="/login" className={styles.loginBtn}>
            <Shield size={16} />
            <span>Bispado</span>
          </Link>
        )}
      </div>
    </header>
  );
}
