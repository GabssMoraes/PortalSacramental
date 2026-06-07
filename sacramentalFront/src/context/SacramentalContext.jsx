import React, { createContext, useState, useEffect } from 'react';

export const SacramentalContext = createContext();

// Função para extrair o ID do vídeo do YouTube de qualquer formato de URL comum
export const extractYoutubeId = (url) => {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : url;
};

const INFO_REUNIAO_PADRAO = {
  data: new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
  presidindo: 'Bispo Lucas Batista',
  dirigindo: 'Irmão Carlos Eduardo',
  regente: 'Irmã Giovana Galdino',
  organista: 'Irmão José Carlos',
  oracaoAbertura: 'Irmão Gustavo Xavier',
  oracaoEncerramento: 'Irmã Maria de Lourdes',
  linkTransmissao: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Link de demonstração
};

const HINOS_PADRAO = [
  { id: '1', momento: 'Hino de Abertura', numero: '1', titulo: 'A Alva Rompe' },
  { id: '2', momento: 'Hino de Sacramento', numero: '110', titulo: 'Vede, Morreu o Redentor' },
  { id: '3', momento: 'Hino Intermediário', numero: '135', titulo: 'Sim, Eu Te Seguirei' },
  { id: '4', momento: 'Hino de Encerramento', numero: '199', titulo: 'Faz-me Andar Só na Luz' }
];

const ORADORES_PADRAO = [
  { id: '1', nome: 'Irmão Samuel Viana', tema: 'O Poder do Templo e da História da Família' },
  { id: '2', nome: 'Irmã Letícia Mendes', tema: 'Caminhar no Rumo dos Convênios' },
  { id: '3', nome: 'Bispo Lucas Batista', tema: 'Testemunhar de Jesus Cristo em Nossas Vidas' }
];

const AVISOS_PADRAO = [
  {
    id: '1',
    titulo: 'Mutirão de Limpeza da Capela',
    conteudo: 'No próximo sábado, às 8h da manhã, teremos o mutirão de limpeza da capela organizada pelo quórum de élderes e pela Sociedade de Socorro. Todos estão convidados a ajudar.',
    data: '13/06/2026'
  },
  {
    id: '2',
    titulo: 'Conferência de Estaca',
    conteudo: 'Nos dias 20 e 21 de junho ocorrerá nossa Conferência de Estaca anual. A sessão de liderança será no sábado às 16h, sessão geral dos adultos no sábado às 19h e a sessão geral de domingo às 10h na sede da estaca.',
    data: '20/06/2026'
  },
  {
    id: '3',
    titulo: 'Atividade dos Jovens',
    conteudo: 'Esta quarta-feira às 19h30 teremos uma atividade conjunta especial da Primária e Organização dos Jovens e Moças sobre preparação para o seminário.',
    data: '10/06/2026'
  }
];

export const SacramentalProvider = ({ children }) => {
  const [infoReuniao, setInfoReuniao] = useState(() => {
    try {
      const saved = localStorage.getItem('portal_sacramental_info');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.presiding && !parsed.presidindo) {
          return {
            data: parsed.date || INFO_REUNIAO_PADRAO.data,
            presidindo: parsed.presiding,
            dirigindo: parsed.conducting || INFO_REUNIAO_PADRAO.dirigindo,
            regente: parsed.chorister || INFO_REUNIAO_PADRAO.regente,
            organista: parsed.organist || INFO_REUNIAO_PADRAO.organista,
            oracaoAbertura: parsed.openingPrayer || INFO_REUNIAO_PADRAO.oracaoAbertura,
            oracaoEncerramento: parsed.closingPrayer || INFO_REUNIAO_PADRAO.oracaoEncerramento,
            linkTransmissao: parsed.broadcastUrl || INFO_REUNIAO_PADRAO.linkTransmissao,
          };
        }
        return parsed;
      }
      return INFO_REUNIAO_PADRAO;
    } catch {
      return INFO_REUNIAO_PADRAO;
    }
  });

  const [hinos, setHinos] = useState(() => {
    try {
      const saved = localStorage.getItem('portal_sacramental_hymns');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(h => {
          if (h.label && !h.momento) {
            return {
              id: h.id,
              momento: h.label,
              numero: h.number || '',
              titulo: h.title || ''
            };
          }
          return h;
        });
      }
      return HINOS_PADRAO;
    } catch {
      return HINOS_PADRAO;
    }
  });


  const [oradores, setOradores] = useState(() => {
    try {
      const saved = localStorage.getItem('portal_sacramental_speakers');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(s => {
          if (s.name && !s.nome) {
            return {
              id: s.id,
              nome: s.name,
              tema: s.topic || ''
            };
          }
          return s;
        });
      }
      return ORADORES_PADRAO;
    } catch {
      return ORADORES_PADRAO;
    }
  });

  const [avisos, setAvisos] = useState(() => {
    try {
      const saved = localStorage.getItem('portal_sacramental_announcements');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(a => {
          if (a.title && !a.titulo) {
            return {
              id: a.id,
              titulo: a.title,
              conteudo: a.content || '',
              data: a.date || ''
            };
          }
          return a;
        });
      }
      return AVISOS_PADRAO;
    } catch {
      return AVISOS_PADRAO;
    }
  });

  const [eAdmin, setEAdmin] = useState(() => {
    try {
      return localStorage.getItem('portal_sacramental_is_admin') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('portal_sacramental_info', JSON.stringify(infoReuniao));
    } catch (e) {
      console.error(e);
    }
  }, [infoReuniao]);

  useEffect(() => {
    try {
      localStorage.setItem('portal_sacramental_hymns', JSON.stringify(hinos));
    } catch (e) {
      console.error(e);
    }
  }, [hinos]);

  useEffect(() => {
    try {
      localStorage.setItem('portal_sacramental_speakers', JSON.stringify(oradores));
    } catch (e) {
      console.error(e);
    }
  }, [oradores]);

  useEffect(() => {
    try {
      localStorage.setItem('portal_sacramental_announcements', JSON.stringify(avisos));
    } catch (e) {
      console.error(e);
    }
  }, [avisos]);

  useEffect(() => {
    try {
      localStorage.setItem('portal_sacramental_is_admin', eAdmin.toString());
    } catch (e) {
      console.error(e);
    }
  }, [eAdmin]);

  const login = (username, password) => {
    if (username.trim().toLowerCase() === 'bispado' && password === 'ala123') {
      setEAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setEAdmin(false);
  };

  const atualizarInfoReuniao = (field, value) => {
    setInfoReuniao(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const adicionarHino = (numero = '', titulo = '', momento = 'Outro Hino') => {
    const newHymn = {
      id: Date.now().toString(),
      momento,
      numero,
      titulo
    };
    setHinos(prev => [...prev, newHymn]);
  };

  const atualizarHino = (id, field, value) => {
    setHinos(prev => prev.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  const removerHino = (id) => {
    setHinos(prev => prev.filter(h => h.id !== id));
  };

  const adicionarOrador = (nome = '', tema = '') => {
    const newSpeaker = {
      id: Date.now().toString(),
      nome,
      tema
    };
    setOradores(prev => [...prev, newSpeaker]);
  };

  const atualizarOrador = (id, field, value) => {
    setOradores(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removerOrador = (id) => {
    setOradores(prev => prev.filter(s => s.id !== id));
  };

  const setListaOradores = (newSpeakers) => {
    setOradores(newSpeakers);
  };

  const adicionarAviso = (titulo = '', conteudo = '', data = '') => {
    const newAnnouncement = {
      id: Date.now().toString(),
      titulo,
      conteudo,
      data: data || new Date().toLocaleDateString('pt-BR')
    };
    setAvisos(prev => [newAnnouncement, ...prev]);
  };

  const atualizarAviso = (id, field, value) => {
    setAvisos(prev => prev.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const removerAviso = (id) => {
    setAvisos(prev => prev.filter(a => a.id !== id));
  };

  const restaurarPadroes = () => {
    try {
      localStorage.removeItem('portal_sacramental_info');
      localStorage.removeItem('portal_sacramental_hymns');
      localStorage.removeItem('portal_sacramental_speakers');
      localStorage.removeItem('portal_sacramental_announcements');
    } catch (e) {
      console.error(e);
    }
    setInfoReuniao(INFO_REUNIAO_PADRAO);
    setHinos(HINOS_PADRAO);
    setOradores(ORADORES_PADRAO);
    setAvisos(AVISOS_PADRAO);
  };

  return (
    <SacramentalContext.Provider
      value={{
        infoReuniao,
        hinos,
        setHinos,
        oradores,
        setOradores,
        setListaOradores,
        avisos,
        setAvisos,
        eAdmin,
        login,
        logout,
        atualizarInfoReuniao,
        adicionarHino,
        atualizarHino,
        removerHino,
        adicionarOrador,
        atualizarOrador,
        removerOrador,
        adicionarAviso,
        atualizarAviso,
        removerAviso,
        restaurarPadroes
      }}
    >
      {children}
    </SacramentalContext.Provider>
  );
};
