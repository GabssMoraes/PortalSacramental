import React, { useContext } from 'react';
import { SacramentalContext } from '../../../context/SacramentalContext';
import { Bell } from 'lucide-react';
import CardPadrao from '../../../components/CardPadrao';
import styles from '../styles.module.css';

export default function AvisosSection() {
  const { avisos } = useContext(SacramentalContext);

  return (
    <section className={styles.announcementsSection}>
      <div className={styles.announcementsHeader}>
        <Bell className={styles.bellIcon} size={24} />
        <h2>Avisos da Ala</h2>
      </div>

      {avisos.length > 0 ? (
        <div className={styles.announcementsGrid}>
          {avisos.map((ann, idx) => (
            <CardPadrao
              key={ann.id}
              titulo={ann.titulo}
              variante="igreja"
              className={styles.announcementCard}
              acoes={<span className={styles.annDate}>{ann.data}</span>}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <p className={styles.annContent}>{ann.conteudo}</p>
            </CardPadrao>
          ))}
        </div>
      ) : (
        <div className={styles.noAnnouncements}>
          <p>Nenhum aviso cadastrado para esta semana.</p>
        </div>
      )}
    </section>
  );
}
