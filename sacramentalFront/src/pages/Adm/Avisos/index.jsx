import React, { useState, useContext } from 'react';
import { SacramentalContext } from '../../../context/SacramentalContext';
import { Plus, Trash2, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import styles from '../styles.module.css';
import { useDragSort } from '../../../hooks/useDragSort';

export default function AvisosTab({ triggerSaveNotification }) {
  const { avisos, setAvisos, adicionarAviso, atualizarAviso, removerAviso } = useContext(SacramentalContext);

  const [newAnnTitle, setNewAnnTitle]     = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');
  const [newAnnDate, setNewAnnDate]       = useState('');

  const {
    draggedIndex,
    overIndex,
    moveItem,
    getDragHandleProps,
    getCardProps,
  } = useDragSort(avisos, setAvisos, triggerSaveNotification);

  const handleAddAnnouncementSubmit = (e) => {
    e.preventDefault();
    if (!newAnnTitle.trim() || !newAnnContent.trim()) return;
    adicionarAviso(newAnnTitle, newAnnContent, newAnnDate);
    setNewAnnTitle('');
    setNewAnnContent('');
    setNewAnnDate('');
    triggerSaveNotification();
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Avisos da Ala</h2>
      <p className={styles.tabSubtitle}>Edite e gerencie o quadro de avisos e comunicados semanais.</p>

      <div className={styles.itemsList}>
        <h3 className={styles.subSectionTitle}>Quadro de Avisos Vigente</h3>
        {avisos.length > 0 ? (
          avisos.map((aviso, index) => {
            const isDragging   = draggedIndex === index;
            const isDropTarget = overIndex === index && draggedIndex !== null && draggedIndex !== index;

            return (
              <div
                key={aviso.id}
                className={`${styles.announcementEditorCard} ${isDragging ? styles.isDragging : ''} ${isDropTarget ? styles.isDropTarget : ''}`}
                {...getCardProps(index)}
              >
                <div className={styles.annRowHeader}>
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
                        disabled={index === avisos.length - 1}
                        className={styles.orderBtn}
                        title="Mover para baixo"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>

                  <div className={styles.inputGroupLarge}>
                    <label className={styles.miniLabel}>Título do Aviso</label>
                    <input
                      type="text"
                      className={styles.inputCompact}
                      value={aviso.titulo}
                      onChange={(e) => {
                        atualizarAviso(aviso.id, 'titulo', e.target.value);
                        triggerSaveNotification();
                      }}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.miniLabel}>Data</label>
                    <input
                      type="text"
                      className={styles.inputCompact}
                      value={aviso.data}
                      onChange={(e) => {
                        atualizarAviso(aviso.id, 'data', e.target.value);
                        triggerSaveNotification();
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      removerAviso(aviso.id);
                      triggerSaveNotification();
                    }}
                    className={styles.deleteBtn}
                    title="Remover Aviso"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className={styles.inputGroup} style={{ marginTop: '0.75rem' }}>
                  <label className={styles.miniLabel}>Conteúdo</label>
                  <textarea
                    className={styles.textareaCompact}
                    value={aviso.conteudo}
                    rows={3}
                    onChange={(e) => {
                      atualizarAviso(aviso.id, 'conteudo', e.target.value);
                      triggerSaveNotification();
                    }}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <p className={styles.noDataText}>Nenhum aviso cadastrado ainda.</p>
        )}
      </div>

      <form onSubmit={handleAddAnnouncementSubmit} className={styles.addItemForm}>
        <h3 className={styles.subSectionTitle}>Cadastrar Novo Aviso</h3>
        <div className={styles.annFormGrid}>
          <div className={styles.inputGroupLarge}>
            <input
              type="text"
              className={styles.input}
              placeholder="Título do Aviso"
              value={newAnnTitle}
              onChange={(e) => setNewAnnTitle(e.target.value)}
            />
          </div>
          <div className={styles.inputGroup}>
            <input
              type="text"
              className={styles.input}
              placeholder="Data (Opcional)"
              value={newAnnDate}
              onChange={(e) => setNewAnnDate(e.target.value)}
            />
          </div>
          <div className={styles.textareaGroup}>
            <textarea
              className={styles.textarea}
              placeholder="Descreva o aviso aqui..."
              value={newAnnContent}
              rows={3}
              onChange={(e) => setNewAnnContent(e.target.value)}
            />
          </div>
          <button type="submit" className={styles.addAnnButton}>
            <Plus size={18} />
            <span>Cadastrar Aviso</span>
          </button>
        </div>
      </form>
    </div>
  );
}
