import React, { useContext } from 'react';
import { SacramentalContext, extractYoutubeId } from '../../../context/SacramentalContext';
import { Tv, Info } from 'lucide-react';
import CardPadrao from '../../../components/CardPadrao';
import styles from '../styles.module.css';

export default function VideoSection() {
  const { infoReuniao } = useContext(SacramentalContext);
  const youtubeId = extractYoutubeId(infoReuniao.linkTransmissao);

  return (
    <CardPadrao
      titulo={youtubeId ? "Transmissão Ao Vivo" : "Transmissão Indisponível"}
      icone={Tv}
      variante="igreja"
      className={styles.videoCard}
      acoes={youtubeId && (
        <span className={styles.liveBadge}>
          <span className={styles.livePulse}></span>
          Online
        </span>
      )}
    >
      <div className={styles.videoWrapper}>
        {youtubeId ? (
          <iframe
            className={styles.iframe}
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=0&rel=0`}
            title="Transmissão da Reunião Sacramental"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        ) : (
          <div className={styles.videoPlaceholder}>
            <Tv size={48} className={styles.placeholderIcon} />
            <h3>Nenhuma transmissão ativa</h3>
            <p>A transmissão começará no horário dominical regulamentar.</p>
          </div>
        )}
      </div>

      <div className={styles.broadcastInfo}>
        <div className={styles.infoIconWrapper}>
          <Info size={18} />
        </div>
        <p>
          Caso a transmissão apresente travamentos, recarregue a página ou verifique sua conexão com a internet.
        </p>
      </div>
    </CardPadrao>
  );
}
