import React, { useContext } from 'react';
import { SacramentalContext } from '../../../context/SacramentalContext';
import styles from '../styles.module.css';

export default function GeralTab({ triggerSaveNotification }) {
  const { infoReuniao, atualizarInfoReuniao } = useContext(SacramentalContext);

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Geral e Presidência</h2>
      <p className={styles.tabSubtitle}>Configure a data e os dirigentes responsáveis pela reunião dominical.</p>

      <div className={styles.formGrid}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Data da Reunião</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.data || ''}
            onChange={(e) => {
              atualizarInfoReuniao('data', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Presidindo</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.presidindo || ''}
            onChange={(e) => {
              atualizarInfoReuniao('presidindo', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Dirigindo</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.dirigindo || ''}
            onChange={(e) => {
              atualizarInfoReuniao('dirigindo', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Regente da Ala</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.regente || ''}
            onChange={(e) => {
              atualizarInfoReuniao('regente', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Organista / Pianista</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.organista || ''}
            onChange={(e) => {
              atualizarInfoReuniao('organista', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>

        <hr className={styles.panelDivider} />

        <div className={styles.inputGroup}>
          <label className={styles.label}>Oração de Abertura (Início)</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.oracaoAbertura || ''}
            onChange={(e) => {
              atualizarInfoReuniao('oracaoAbertura', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Oração de Encerramento (Fim)</label>
          <input
            type="text"
            className={styles.input}
            value={infoReuniao.oracaoEncerramento || ''}
            onChange={(e) => {
              atualizarInfoReuniao('oracaoEncerramento', e.target.value);
              triggerSaveNotification();
            }}
          />
        </div>
      </div>
    </div>
  );
}
