import React from 'react';
import Header from '../../components/Header';
import styles from './styles.module.css';

import VideoSection from './Video';
import ProgramaSection from './Programa';
import AvisosSection from './Avisos';

export default function VisitorDashboard() {
  return (
    <div className={styles.appContainer}>
      <Header />
      <main className={styles.mainContent}>
        <VideoSection />
        <ProgramaSection />
      </main>
      <AvisosSection />
      <footer className={styles.mainFooter}>
        <p>© {new Date().getFullYear()} Portal Sacramental. Desenvolvido para Ala Taubaté 1 de "A Igreja de Jesus Cristo dos Santos dos Últimos Dias".</p>
      </footer>
    </div>
  );
}
