import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SacramentalContext } from '../../context/SacramentalContext';
import {
  LogOut, ExternalLink, Calendar, Music, UserCheck, Bell, Tv,
  Check, Church
} from 'lucide-react';
import styles from './styles.module.css';
import CardPadrao from '../../components/CardPadrao';

// Importando as abas segregadas
import GeralTab from './Geral';
import HinosTab from './hinos';
import OradoresTab from './Oradores';
import AvisosTab from './Avisos';
import TransmissaoTab from './Transmissao';

export default function AdminDashboard() {
  const { logout, restaurarPadroes } = useContext(SacramentalContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const [showSavedToast, setShowSavedToast] = useState(false);

  const triggerSaveNotification = () => {
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.adminContainer}>
      {showSavedToast && (
        <div className={styles.saveToast}>
          <Check size={16} />
          <span>Alterações salvas!</span>
        </div>
      )}

      <header className={styles.header}>
        <div className={styles.brand}>
          <Church size={24} className={styles.churchIcon} />
          <div>
            <h1 className={styles.mainTitle}>Portal Sacramental</h1>
            <span className={styles.badge}>Painel de Administração</span>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button 
            onClick={() => {
              if (window.confirm("Deseja restaurar as informações padrão do código? Isso substituirá suas edições atuais pelas originais.")) {
                restaurarPadroes();
                triggerSaveNotification();
              }
            }} 
            className={styles.resetBtn}
          >
            Restaurar Padrões
          </button>
          <Link to="/" className={styles.viewSiteBtn}>
            <span>Visualizar Site</span>
            <ExternalLink size={16} />
          </Link>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={16} />
            <span>Sair</span>
          </button>
        </div>
      </header>

      <div className={styles.contentLayout}>
        <CardPadrao variante="igreja" className={styles.sidebar}>
          <button
            className={`${styles.tabBtn} ${activeTab === 'general' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('general')}
          >
            <Calendar size={18} />
            <span>Geral e Presidência</span>
          </button>

          <button
            className={`${styles.tabBtn} ${activeTab === 'hymns' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('hymns')}
          >
            <Music size={18} />
            <span>Hinos e Adoração</span>
          </button>

          <button
            className={`${styles.tabBtn} ${activeTab === 'speakers' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('speakers')}
          >
            <UserCheck size={18} />
            <span>Discursantes</span>
          </button>

          <button
            className={`${styles.tabBtn} ${activeTab === 'announcements' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('announcements')}
          >
            <Bell size={18} />
            <span>Avisos da Ala</span>
          </button>

          <button
            className={`${styles.tabBtn} ${activeTab === 'broadcast' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('broadcast')}
          >
            <Tv size={18} />
            <span>Transmissão Ao Vivo</span>
          </button>
        </CardPadrao>

        <CardPadrao variante="igreja" className={styles.mainPanel}>
          {activeTab === 'general' && (
            <GeralTab triggerSaveNotification={triggerSaveNotification} />
          )}

          {activeTab === 'hymns' && (
            <HinosTab triggerSaveNotification={triggerSaveNotification} />
          )}

          {activeTab === 'speakers' && (
            <OradoresTab triggerSaveNotification={triggerSaveNotification} />
          )}

          {activeTab === 'announcements' && (
            <AvisosTab triggerSaveNotification={triggerSaveNotification} />
          )}

          {activeTab === 'broadcast' && (
            <TransmissaoTab triggerSaveNotification={triggerSaveNotification} />
          )}
        </CardPadrao>
      </div>
    </div>
  );
}
