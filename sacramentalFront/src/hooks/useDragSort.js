import { useState, useRef, useCallback } from 'react';

/**
 * useDragSort — Reordenação com ghost clone.
 *
 * O drag só inicia quando o usuário clica/toca no drag handle
 * (elemento com `data-drag-handle`), e não em qualquer ponto do card.
 *
 * Uso nos componentes:
 *   - Aplique `{...getDragHandleProps(index)}` no wrapper do ícone GripVertical.
 *   - Aplique `{...getCardProps(index)}` no card (onDragOver, onDragEnd, etc.).
 *   - Adicione `data-drag-index={index}` no card para detecção touch.
 */
export function useDragSort(list, setList, onSortEnd) {
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [overIndex, setOverIndex]       = useState(null);

  /* ── Refs ── */
  const canDragRef    = useRef(false);   // desktop: só true quando mousedown no handle
  const ghostRef      = useRef(null);    // clone flutuante (mobile)
  const offsetRef     = useRef({ x: 0, y: 0 });
  const touchDragIdx  = useRef(null);

  /* ══════════════════════════════════════
     DESKTOP — HTML5 DnD
     O card é sempre draggable, mas o dragStart
     só é executado de verdade se canDragRef === true.
  ══════════════════════════════════════ */
  const handleDragStart = useCallback((e, index) => {
    if (!canDragRef.current) {
      e.preventDefault();
      return;
    }

    setDraggedIndex(index);
    setOverIndex(index);
    e.dataTransfer.effectAllowed = 'move';

    /* Imagem transparente → CSS assume o visual */
    const blank = document.createElement('div');
    blank.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;';
    document.body.appendChild(blank);
    e.dataTransfer.setDragImage(blank, 0, 0);
    setTimeout(() => document.body.removeChild(blank), 0);
  }, []);

  const handleDragEnter = useCallback((e, index) => {
    e.preventDefault();
    if (draggedIndex === null) return;
    setOverIndex(index);
  }, [draggedIndex]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  const handleDragEnd = useCallback(() => {
    canDragRef.current = false;

    if (draggedIndex !== null && overIndex !== null && draggedIndex !== overIndex) {
      const next = [...list];
      const [item] = next.splice(draggedIndex, 1);
      next.splice(overIndex, 0, item);
      setList(next);
    }
    setDraggedIndex(null);
    setOverIndex(null);
    onSortEnd?.();
  }, [draggedIndex, overIndex, list, setList, onSortEnd]);

  /* ══════════════════════════════════════
     MOBILE — Touch com clone flutuante
     Só inicia se o toque for no drag handle.
  ══════════════════════════════════════ */
  const createGhost = useCallback((sourceEl, touchX, touchY) => {
    const rect  = sourceEl.getBoundingClientRect();
    const clone = sourceEl.cloneNode(true);

    clone.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.96;
      transform: scale(1.04) rotate(-1.5deg);
      box-shadow: 0 20px 40px rgba(10,30,63,0.25), 0 2px 8px rgba(197,160,89,0.3);
      border: 1.5px solid rgba(197,160,89,0.7);
      border-radius: 12px;
      background: #ffffff;
    `;

    document.body.appendChild(clone);
    ghostRef.current = clone;
    offsetRef.current = { x: touchX - rect.left, y: touchY - rect.top };
  }, []);

  const moveGhost = useCallback((touchX, touchY) => {
    if (!ghostRef.current) return;
    ghostRef.current.style.left = `${touchX - offsetRef.current.x}px`;
    ghostRef.current.style.top  = `${touchY - offsetRef.current.y}px`;
  }, []);

  const removeGhost = useCallback(() => {
    if (ghostRef.current) {
      ghostRef.current.remove();
      ghostRef.current = null;
    }
  }, []);

  /**
   * handleTouchStart — deve ser colocado no CARD inteiro mas internamente
   * só ativa o drag se o toque veio de dentro do drag handle.
   */
  const handleTouchStart = useCallback((e, index) => {
    /* Verifica se o toque foi no handle (ou dentro dele) */
    const isOnHandle = !!e.target.closest('[data-drag-handle]');
    if (!isOnHandle) return;

    e.stopPropagation();
    const touch  = e.touches[0];
    const cardEl = e.currentTarget;

    touchDragIdx.current = index;
    setDraggedIndex(index);
    setOverIndex(index);
    createGhost(cardEl, touch.clientX, touch.clientY);
  }, [createGhost]);

  const handleTouchMove = useCallback((e) => {
    if (touchDragIdx.current === null) return;
    e.preventDefault();

    const touch = e.touches[0];
    moveGhost(touch.clientX, touch.clientY);

    /* Detecta qual card está sob o dedo */
    const el   = document.elementFromPoint(touch.clientX, touch.clientY);
    if (!el) return;
    const card = el.closest('[data-drag-index]');
    if (card) {
      const idx = parseInt(card.getAttribute('data-drag-index'), 10);
      if (!isNaN(idx)) setOverIndex(idx);
    }
  }, [moveGhost]);

  const handleTouchEnd = useCallback(() => {
    if (touchDragIdx.current !== null && overIndex !== null && touchDragIdx.current !== overIndex) {
      const next = [...list];
      const [item] = next.splice(touchDragIdx.current, 1);
      next.splice(overIndex, 0, item);
      setList(next);
    }

    removeGhost();
    touchDragIdx.current = null;
    setDraggedIndex(null);
    setOverIndex(null);
    onSortEnd?.();
  }, [overIndex, list, setList, onSortEnd, removeGhost]);

  /* ══════════════════════════════════════
     Botões ↑ ↓
  ══════════════════════════════════════ */
  const moveItem = useCallback((index, direction) => {
    const next = direction === 'up' ? index - 1 : index + 1;
    if (next < 0 || next >= list.length) return;
    const arr = [...list];
    const [item] = arr.splice(index, 1);
    arr.splice(next, 0, item);
    setList(arr);
    onSortEnd?.();
  }, [list, setList, onSortEnd]);

  /* ══════════════════════════════════════
     Props helpers
  ══════════════════════════════════════ */

  /**
   * Aplique no wrapper do ícone GripVertical.
   * Ativa o drag no mousedown (desktop) e sinaliza ao touch (mobile via data-drag-handle).
   */
  const getDragHandleProps = useCallback(() => ({
    'data-drag-handle': true,
    onMouseDown: () => { canDragRef.current = true; },
    onMouseUp:   () => { canDragRef.current = false; },
  }), []);

  /**
   * Aplique no card (div raiz de cada item).
   */
  const getCardProps = useCallback((index) => ({
    draggable: true,
    'data-drag-index': index,
    onDragStart: (e) => handleDragStart(e, index),
    onDragEnter: (e) => handleDragEnter(e, index),
    onDragOver:  handleDragOver,
    onDragEnd:   handleDragEnd,
    onTouchStart: (e) => handleTouchStart(e, index),
    onTouchMove:  handleTouchMove,
    onTouchEnd:   handleTouchEnd,
  }), [handleDragStart, handleDragEnter, handleDragOver, handleDragEnd,
       handleTouchStart, handleTouchMove, handleTouchEnd]);

  return {
    draggedIndex,
    overIndex,
    moveItem,
    getDragHandleProps,
    getCardProps,
    /* mantidos para compatibilidade direta se necessário */
    handleDragStart,
    handleDragEnter,
    handleDragOver,
    handleDragEnd,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
}
