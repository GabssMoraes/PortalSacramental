import React, { useState, useContext } from 'react';
import { SacramentalContext } from '../../../context/SacramentalContext';
import { Plus, Trash2, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import styles from '../styles.module.css';
import { useDragSort } from '../../../hooks/useDragSort';

export default function HinosTab({ triggerSaveNotification }) {
  const { hinos, setHinos, adicionarHino, atualizarHino, removerHino } = useContext(SacramentalContext);

  const [newHymnNumber, setNewHymnNumber] = useState('');
  const [newHymnTitle, setNewHymnTitle]   = useState('');
  const [newHymnLabel, setNewHymnLabel]   = useState('Hino Intermediário');

  const {
    draggedIndex,
    overIndex,
    moveItem,
    getDragHandleProps,
    getCardProps,
  } = useDragSort(hinos, setHinos, triggerSaveNotification);

  const handleAddHymnSubmit = (e) => {
    e.preventDefault();
    if (!newHymnTitle.trim()) return;
    adicionarHino(newHymnNumber, newHymnTitle, newHymnLabel);
    setNewHymnNumber('');
    setNewHymnTitle('');
    setNewHymnLabel('Hino Intermediário');
    triggerSaveNotification();
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Hinos e Adoração</h2>
      <p className={styles.tabSubtitle}>Adicione ou edite os hinos. O sistema suporta número flexível de hinos.</p>

      <div className={styles.itemsList}>
        <h3 className={styles.subSectionTitle}>Hinos Cadastrados</h3>
        {hinos.map((hino, index) => {
          const isDragging   = draggedIndex === index;
          const isDropTarget = overIndex === index && draggedIndex !== null && draggedIndex !== index;

          return (
            <div
              key={hino.id}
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
                      disabled={index === hinos.length - 1}
                      className={styles.orderBtn}
                      title="Mover para baixo"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.miniLabel}>Momento/Rótulo</label>
                  <input
                    type="text"
                    className={styles.inputCompact}
                    value={hino.momento}
                    onChange={(e) => {
                      atualizarHino(hino.id, 'momento', e.target.value);
                      triggerSaveNotification();
                    }}
                  />
                </div>

                <div className={styles.inputGroupSmall}>
                  <label className={styles.miniLabel}>Nº Hino</label>
                  <input
                    type="text"
                    className={styles.inputCompact}
                    value={hino.numero}
                    onChange={(e) => {
                      atualizarHino(hino.id, 'numero', e.target.value);
                      triggerSaveNotification();
                    }}
                  />
                </div>

                <div className={styles.inputGroupLarge}>
                  <label className={styles.miniLabel}>Título do Hino</label>
                  <input
                    type="text"
                    className={styles.inputCompact}
                    value={hino.titulo}
                    onChange={(e) => {
                      atualizarHino(hino.id, 'titulo', e.target.value);
                      triggerSaveNotification();
                    }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    removerHino(hino.id);
                    triggerSaveNotification();
                  }}
                  className={styles.deleteBtn}
                  title="Remover Hino"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleAddHymnSubmit} className={styles.addItemForm}>
        <h3 className={styles.subSectionTitle}>Adicionar Novo Hino</h3>
        <div className={styles.newItemRow}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              className={styles.input}
              placeholder="Ex: Hino Intermediário"
              value={newHymnLabel}
              onChange={(e) => setNewHymnLabel(e.target.value)}
            />
          </div>
          <div className={styles.inputGroupSmall}>
            <input
              type="text"
              className={styles.input}
              placeholder="Nº"
              value={newHymnNumber}
              onChange={(e) => setNewHymnNumber(e.target.value)}
            />
          </div>
          <div className={styles.inputGroupLarge}>
            <input
              type="text"
              className={styles.input}
              placeholder="Título do Hino"
              value={newHymnTitle}
              onChange={(e) => setNewHymnTitle(e.target.value)}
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
