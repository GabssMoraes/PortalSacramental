import React, { useState, useContext } from 'react';
import { SacramentalContext } from '../../../context/SacramentalContext';
import { Plus, Trash2, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import styles from '../styles.module.css';
import { useDragSort } from '../../../hooks/useDragSort';

export default function OradoresTab({ triggerSaveNotification }) {
  const { oradores, setOradores, adicionarOrador, atualizarOrador, removerOrador } = useContext(SacramentalContext);

  const [newSpeakerName, setNewSpeakerName] = useState('');
  const [newSpeakerTopic, setNewSpeakerTopic] = useState('');

  const {
    draggedIndex,
    overIndex,
    moveItem,
    getDragHandleProps,
    getCardProps,
  } = useDragSort(oradores, setOradores, triggerSaveNotification);

  const handleAddSpeakerSubmit = (e) => {
    e.preventDefault();
    if (!newSpeakerName.trim()) return;
    adicionarOrador(newSpeakerName, newSpeakerTopic);
    setNewSpeakerName('');
    setNewSpeakerTopic('');
    triggerSaveNotification();
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Discursantes / Oradores</h2>
      <p className={styles.tabSubtitle}>Gerencie os oradores convidados para discursar na reunião sacramental.</p>

      <div className={styles.itemsList}>
        <h3 className={styles.subSectionTitle}>Oradores do Domingo</h3>
        {oradores.length > 0 ? (
          oradores.map((orador, index) => {
            const isDragging   = draggedIndex === index;
            const isDropTarget = overIndex === index && draggedIndex !== null && draggedIndex !== index;

            return (
              <div
                key={orador.id}
                className={`${styles.itemCard} ${isDragging ? styles.isDragging : ''} ${isDropTarget ? styles.isDropTarget : ''}`}
                {...getCardProps(index)}
              >
                <div className={styles.itemInputsRow}>
                  <div className={styles.itemControls}>
                    <div className={styles.dragHandle} title="Arrastar para reordenar" {...getDragHandleProps()}>
                      <GripVertical size={16} />
                    </div>
                    <div className={styles.indexLabel}>#{index + 1}</div>
                    <div className={styles.orderButtons}>
                      <button
                        type="button"
                        onClick={() => moveItem(index, 'up')}
                        disabled={index === 0}
                        className={styles.orderBtn}
                        title="Mover para cima"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(index, 'down')}
                        disabled={index === oradores.length - 1}
                        className={styles.orderBtn}
                        title="Mover para baixo"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>

                  <div className={styles.inputGroupLarge}>
                    <label className={styles.miniLabel}>Nome do Orador</label>
                    <input
                      type="text"
                      className={styles.inputCompact}
                      value={orador.nome}
                      onChange={(e) => {
                        atualizarOrador(orador.id, 'nome', e.target.value);
                        triggerSaveNotification();
                      }}
                    />
                  </div>

                  <div className={styles.inputGroupExtraLarge}>
                    <label className={styles.miniLabel}>Tema / Assunto</label>
                    <input
                      type="text"
                      className={styles.inputCompact}
                      value={orador.tema}
                      onChange={(e) => {
                        atualizarOrador(orador.id, 'tema', e.target.value);
                        triggerSaveNotification();
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      removerOrador(orador.id);
                      triggerSaveNotification();
                    }}
                    className={styles.deleteBtn}
                    title="Remover Orador"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className={styles.noDataText}>Nenhum orador cadastrado ainda.</p>
        )}
      </div>

      <form onSubmit={handleAddSpeakerSubmit} className={styles.addItemForm}>
        <h3 className={styles.subSectionTitle}>Adicionar Novo Orador</h3>
        <div className={styles.newItemRow}>
          <div className={styles.inputGroupLarge}>
            <input
              type="text"
              className={styles.input}
              placeholder="Nome do Orador"
              value={newSpeakerName}
              onChange={(e) => setNewSpeakerName(e.target.value)}
            />
          </div>
          <div className={styles.inputGroupExtraLarge}>
            <input
              type="text"
              className={styles.input}
              placeholder="Tema do Discurso"
              value={newSpeakerTopic}
              onChange={(e) => setNewSpeakerTopic(e.target.value)}
            />
          </div>
          <button type="submit" className={styles.addButton}>
            <Plus size={18} />
            <span>Adicionar</span>
          </button>
        </div>
      </form>
    </div>
  );
}
