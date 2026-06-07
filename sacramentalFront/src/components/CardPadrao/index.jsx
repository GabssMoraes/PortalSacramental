import React from 'react';
import styles from './styles.module.css';

export default function CardPadrao({
  children,
  titulo,
  subtitulo,
  icone: Icone,
  variante = 'igreja',
  className = '',
  acoes,
  style
}) {
  return (
    <div style={style} className={`${styles.card} ${styles[variante]} ${className} animate-fade-in`}>
      {(titulo || Icone || acoes) && (
        <div className={styles.cardHeader}>
          <div className={styles.titleArea}>
            {Icone && <Icone className={styles.cardIcon} size={22} />}
            <div>
              {titulo && <h2 className={styles.cardTitle}>{titulo}</h2>}
              {subtitulo && <p className={styles.cardSubtitle}>{subtitulo}</p>}
            </div>
          </div>
          {acoes && <div className={styles.acoes}>{acoes}</div>}
        </div>
      )}
      <div className={styles.cardBody}>
        {children}
      </div>
    </div>
  );
}
