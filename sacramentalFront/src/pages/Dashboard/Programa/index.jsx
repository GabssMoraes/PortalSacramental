import React, { useContext } from 'react';
import { SacramentalContext } from '../../../context/SacramentalContext';
import { Calendar, Music, UserCheck, FileText, Volume2 } from 'lucide-react';
import CardPadrao from '../../../components/CardPadrao';
import styles from '../styles.module.css';

export default function ProgramaSection() {
  const { infoReuniao, hinos, oradores } = useContext(SacramentalContext);
  const hinoAbertura = hinos.find(h => h.momento?.toLowerCase().includes('abertura')) || hinos[0];
  const hinoSacramento = hinos.find(h => h.momento?.toLowerCase().includes('sacramento')) || hinos[1];
  const hinoEncerramento = hinos.find(h => h.momento?.toLowerCase().includes('encerramento')) || hinos[hinos.length - 1];

  const hinosIntermediarios = hinos.filter(h =>
    h.id !== (hinoAbertura?.id) &&
    h.id !== (hinoSacramento?.id) &&
    h.id !== (hinoEncerramento?.id)
  );

  return (
    <CardPadrao variante="igreja" className={styles.programCard}>
      <div className={styles.sheetHeader}>
        <h3 className={styles.churchNameHeader}>A IGREJA DE JESUS CRISTO DOS SANTOS DOS ÚLTIMOS DIAS</h3>
        <h1 className={styles.meetingTitle}>Reunião Sacramental</h1>
        <div className={styles.dividerOrnate}>✦</div>
        <div className={styles.meetingDate}>
          <Calendar size={14} />
          <span>{infoReuniao.data}</span>
        </div>
      </div>

      <div className={styles.metaGrid}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Presidindo:</span>
          <span className={styles.metaValue}>{infoReuniao.presidindo}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Dirigindo:</span>
          <span className={styles.metaValue}>{infoReuniao.dirigindo}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Regente:</span>
          <span className={styles.metaValue}>{infoReuniao.regente}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Organista:</span>
          <span className={styles.metaValue}>{infoReuniao.organista}</span>
        </div>
      </div>

      <hr className={styles.sheetDivider} />
      <div className={styles.orderOfService}>
        <h4 className={styles.orderTitle}>Programação da Reunião Sacramental</h4>
        <ul className={styles.timeline}>

          {hinoAbertura && (
            <li className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <Music size={14} />
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeaderRow}>
                  <span className={styles.timelineLabel}>Hino de Abertura</span>
                  <span className={styles.hymnNumber}>Nº {hinoAbertura.numero}</span>
                </div>
                <p className={styles.timelineTitle}>{hinoAbertura.titulo}</p>
              </div>
            </li>
          )}

          <li className={styles.timelineItem}>
            <div className={styles.timelineMarker}>
              <UserCheck size={14} />
            </div>
            <div className={styles.timelineContent}>
              <span className={styles.timelineLabel}>Oração de Abertura</span>
              <p className={styles.timelineTitle}>{infoReuniao.oracaoAbertura}</p>
            </div>
          </li>

          <li className={styles.timelineItem}>
            <div className={styles.timelineMarker}>
              <FileText size={14} />
            </div>
            <div className={styles.timelineContent}>
              <span className={styles.timelineLabel}>Assuntos da Ala e Avisos</span>
              <p className={styles.timelineTitle}>Bispado</p>
            </div>
          </li>

          {hinoSacramento && (
            <li className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <Music size={14} />
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeaderRow}>
                  <span className={styles.timelineLabel}>Hino de Sacramento</span>
                  <span className={styles.hymnNumber}>Nº {hinoSacramento.numero}</span>
                </div>
                <p className={styles.timelineTitle}>{hinoSacramento.titulo}</p>
              </div>
            </li>
          )}

          <li className={`${styles.timelineItem} ${styles.sacramentAdmin}`}>
            <div className={styles.timelineMarker}>
              <Volume2 size={14} />
            </div>
            <div className={styles.timelineContent}>
              <span className={styles.timelineLabel}>Administração do Sacramento</span>
              <p className={styles.timelineDesc}>
                Momento solene em que relembramos nossos convênios batismais.
              </p>
            </div>
          </li>

          {oradores.map((orador, index) => {
            const items = [];
            items.push(
              <li key={`orador-${orador.id}`} className={styles.timelineItem}>
                <div className={styles.timelineMarker}>
                  <UserCheck size={14} />
                </div>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineLabel}>
                    {index === 0 ? 'Primeiro Orador' : index === oradores.length - 1 ? 'Último Orador' : 'Orador'}
                  </span>
                  <p className={styles.timelineTitle}>{orador.nome}</p>
                  {orador.tema && <p className={styles.speakerTopic}>Tema: "{orador.tema}"</p>}
                </div>
              </li>
            );

            if (hinosIntermediarios[index]) {
              const intHymn = hinosIntermediarios[index];
              items.push(
                <li key={`int-hymn-${intHymn.id}`} className={styles.timelineItem}>
                  <div className={styles.timelineMarker}>
                    <Music size={14} />
                  </div>
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineHeaderRow}>
                      <span className={styles.timelineLabel}>{intHymn.momento}</span>
                      <span className={styles.hymnNumber}>Nº {intHymn.numero}</span>
                    </div>
                    <p className={styles.timelineTitle}>{intHymn.titulo}</p>
                  </div>
                </li>
              );
            }

            return items;
          })}

          {hinosIntermediarios.slice(oradores.length).map(intHymn => (
            <li key={`int-hymn-left-${intHymn.id}`} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <Music size={14} />
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeaderRow}>
                  <span className={styles.timelineLabel}>{intHymn.momento}</span>
                  <span className={styles.hymnNumber}>Nº {intHymn.numero}</span>
                </div>
                <p className={styles.timelineTitle}>{intHymn.titulo}</p>
              </div>
            </li>
          ))}

          {hinoEncerramento && (
            <li className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <Music size={14} />
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeaderRow}>
                  <span className={styles.timelineLabel}>Hino de Encerramento</span>
                  <span className={styles.hymnNumber}>Nº {hinoEncerramento.numero}</span>
                </div>
                <p className={styles.timelineTitle}>{hinoEncerramento.titulo}</p>
              </div>
            </li>
          )}

          <li className={styles.timelineItem}>
            <div className={styles.timelineMarker}>
              <UserCheck size={14} />
            </div>
            <div className={styles.timelineContent}>
              <span className={styles.timelineLabel}>Oração de Encerramento</span>
              <p className={styles.timelineTitle}>{infoReuniao.oracaoEncerramento}</p>
            </div>
          </li>
        </ul>
      </div>
    </CardPadrao>
  );
}
