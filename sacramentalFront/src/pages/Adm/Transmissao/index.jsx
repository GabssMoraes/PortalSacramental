import React, { useContext } from 'react';
import { SacramentalContext, extractYoutubeId } from '../../../context/SacramentalContext';
import { Tv } from 'lucide-react';
import styles from '../styles.module.css';

export default function TransmissaoTab({ triggerSaveNotification }) {
  const { infoReuniao, atualizarInfoReuniao } = useContext(SacramentalContext);

  const youtubeId = extractYoutubeId(infoReuniao.linkTransmissao);

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Transmissão Ao Vivo</h2>
      <p className={styles.tabSubtitle}>Insira o link da transmissão do YouTube (pode ser o link completo ou o ID da live).</p>

      <div className={styles.broadcastEditor}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Link do YouTube</label>
          <div className={styles.youtubeInputWrapper}>
            <Tv size={20} className={styles.youtubeIcon} />
            <input
              type="text"
              className={styles.youtubeInput}
              placeholder="Ex: https://www.youtube.com/watch?v=..."
              value={infoReuniao.linkTransmissao || ''}
              onChange={(e) => {
                atualizarInfoReuniao('linkTransmissao', e.target.value);
                triggerSaveNotification();
              }}
            />
          </div>
          <span className={styles.inputHelperText}>
            O sistema extrairá automaticamente o identificador único da transmissão e incorporará o player do YouTube no painel do visitante.
          </span>
        </div>

        <div className={styles.previewContainer}>
          <h4 className={styles.previewTitle}>Pré-visualização do Player</h4>
          <div className={styles.youtubeEmbedPreview}>
            {youtubeId ? (
              <iframe
                className={styles.previewIframe}
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title="Youtube Preview"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            ) : (
              <div className={styles.previewPlaceholder}>
                <Tv size={32} />
                <p>Nenhuma transmissão configurada</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
