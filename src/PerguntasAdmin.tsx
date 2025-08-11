import React, { useEffect, useState } from 'react';
import AdminMenu from './AdminMenu';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Radio, FormControlLabel, Paper, Pagination, Box
} from '@mui/material';

interface Alternativa {
  letra: string;
  texto: string;
  correta?: boolean;
}

interface Pergunta {
  id: string;
  enunciado: string;
  alternativas: Alternativa[];
  respostaCorreta: string;
  disciplina_id: string;
  classe_id: string;
  epoca_id: string;
  nivel_ensino: string;
}

const PerguntasAdmin: React.FC = () => {
  const [sucessoEditar, setSucessoEditar] = useState('');
  const [editarOpen, setEditarOpen] = useState(false);
  const [perguntaEditar, setPerguntaEditar] = useState<Pergunta | null>(null);
  const [editando, setEditando] = useState(false);
  const [erroEditar, setErroEditar] = useState('');
  const abrirEditarPergunta = (p: Pergunta) => {
  setSucessoEditar('');
    setPerguntaEditar({ ...p });
    setEditarOpen(true);
    setErroEditar('');
  };

  const handleEditarPerguntaChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!perguntaEditar) return;
    setPerguntaEditar({ ...perguntaEditar, [e.target.name]: e.target.value });
  };

  const handleEditarAlternativaChange = (idx: number, campo: string, valor: string | boolean) => {
    if (!perguntaEditar) return;
    const alternativas = [...perguntaEditar.alternativas];
    alternativas[idx] = { ...alternativas[idx], [campo]: valor };
    setPerguntaEditar({ ...perguntaEditar, alternativas });
  };

  const handleEditarCorretaChange = (idx: number) => {
    if (!perguntaEditar) return;
    const alternativas = perguntaEditar.alternativas.map((alt, i) => ({ ...alt, correta: i === idx }));
    setPerguntaEditar({ ...perguntaEditar, alternativas });
  };

  const salvarEdicaoPergunta = async () => {
    if (!perguntaEditar) return;
  setEditando(true);
  setErroEditar('');
  setSucessoEditar('');
    const token = localStorage.getItem('token');
    const respostaCorreta = perguntaEditar.alternativas.find(alt => alt.correta)?.letra || '';
    const payload = {
      ...perguntaEditar,
      respostaCorreta,
    };
    try {
      const resp = await fetch(`http://localhost:3000/perguntas/${perguntaEditar.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (resp.ok) {
        setSucessoEditar('Pergunta editada com sucesso!');
        setTimeout(() => {
          setEditarOpen(false);
          setSucessoEditar('');
          buscarPerguntas();
        }, 1500);
      } else {
        const data = await resp.json();
        setErroEditar(data.message || 'Erro ao editar pergunta');
      }
    } catch {
      setErroEditar('Erro ao conectar ao servidor');
    }
    setEditando(false);
  };
  const [detalhesOpen, setDetalhesOpen] = useState(false);
  const [perguntaDetalhes, setPerguntaDetalhes] = useState<Pergunta | null>(null);
  const handleVerDetalhes = (p: Pergunta) => {
    setPerguntaDetalhes(p);
    setDetalhesOpen(true);
  };
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [perguntaParaApagar, setPerguntaParaApagar] = useState<string | null>(null);
  const handleApagarPergunta = (id: string) => {
    setPerguntaParaApagar(id);
    setConfirmDialogOpen(true);
  };

  const confirmarApagarPergunta = async () => {
    if (!perguntaParaApagar) return;
    const token = localStorage.getItem('token');
    try {
      const resp = await fetch(`http://localhost:3000/perguntas/${perguntaParaApagar}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      if (resp.ok) {
        buscarPerguntas();
      } else {
        alert('Erro ao apagar pergunta');
      }
    } catch {
      alert('Erro ao conectar ao servidor');
    }
    setConfirmDialogOpen(false);
    setPerguntaParaApagar(null);
  };
  const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtros, setFiltros] = useState({ disciplina_id: '', classe_id: '', epoca_id: '', nivel_ensino: '' });
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [modalAberto, setModalAberto] = useState(false);
  const [novaPergunta, setNovaPergunta] = useState({
    enunciado: '',
    disciplina_id: '',
    classe_id: '',
    epoca_id: '',
    nivel_ensino: '',
    alternativas: [
      { letra: 'A', texto: '', correta: false },
      { letra: 'B', texto: '', correta: false },
      { letra: 'C', texto: '', correta: false },
      { letra: 'D', texto: '', correta: false },
    ],
  });
  const [salvando, setSalvando] = useState(false);
  const [erroModal, setErroModal] = useState('');
  const porPagina = 10;

  const buscarPerguntas = () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    const params = [];
  if (filtros.disciplina_id) params.push(`disciplina_id=${filtros.disciplina_id}`);
  if (filtros.classe_id) params.push(`classe_id=${filtros.classe_id}`);
  if (filtros.epoca_id) params.push(`epoca_id=${filtros.epoca_id}`);
  if (filtros.nivel_ensino) params.push(`nivel_ensino=${filtros.nivel_ensino}`);
    params.push(`page=${pagina}`);
    params.push(`limit=${porPagina}`);
    const url = `http://localhost:3000/perguntas?${params.join('&')}`;
    fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        setPerguntas(data.items || data);
        setTotalPaginas(data.totalPages || 1);
        setLoading(false);
      })
      .catch(() => {
        setError('Erro ao carregar perguntas.');
        setLoading(false);
      });
  };

  useEffect(() => {
    buscarPerguntas();
    // eslint-disable-next-line
  }, [filtros, pagina]);

  const handleFiltroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
    setPagina(1);
  };

  const handlePaginaChange = (novaPagina: number) => {
    setPagina(novaPagina);
  };

  const abrirModal = () => {
    setModalAberto(true);
    setNovaPergunta({
      enunciado: '',
      disciplina_id: '',
      classe_id: '',
      epoca_id: '',
      nivel_ensino: '',
      alternativas: [
        { letra: 'A', texto: '', correta: false },
        { letra: 'B', texto: '', correta: false },
        { letra: 'C', texto: '', correta: false },
        { letra: 'D', texto: '', correta: false },
      ],
    });
    setErroModal('');
  };
  const fecharModal = () => setModalAberto(false);

  const handleNovaPerguntaChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNovaPergunta({ ...novaPergunta, [e.target.name]: e.target.value });
  };
  const handleAlternativaChange = (idx: number, campo: string, valor: string | boolean) => {
    const alternativas = [...novaPergunta.alternativas];
    alternativas[idx] = { ...alternativas[idx], [campo]: valor };
    setNovaPergunta({ ...novaPergunta, alternativas });
  };
  const handleCorretaChange = (idx: number) => {
    const alternativas = novaPergunta.alternativas.map((alt, i) => ({ ...alt, correta: i === idx }));
    setNovaPergunta({ ...novaPergunta, alternativas });
  };
  const handleSalvarPergunta = async () => {
    setSalvando(true);
    setErroModal('');
    const token = localStorage.getItem('token');
    // Monta respostaCorreta a partir da alternativa marcada como correta
    const respostaCorreta = novaPergunta.alternativas.find(alt => alt.correta)?.letra || '';
    const payload = {
      ...novaPergunta,
      respostaCorreta,
    };
    try {
      const resp = await fetch('http://localhost:3000/perguntas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (resp.ok) {
        fecharModal();
        buscarPerguntas();
      } else {
        const data = await resp.json();
        setErroModal(data.message || 'Erro ao salvar pergunta');
      }
    } catch {
      setErroModal('Erro ao conectar ao servidor');
    }
    setSalvando(false);
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: 80 }}>Carregando perguntas...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', marginTop: 80 }}>{error}</div>;

  return (
    <Box sx={{ display: 'flex', bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <AdminMenu />
      <Box sx={{ maxWidth: 900, mx: 'auto', my: 5, p: 4, ml: '220px', width: '100%', bgcolor: '#fff', borderRadius: 2, boxShadow: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <h2>Perguntas</h2>
          <Button variant="contained" color="primary" onClick={abrirModal}>Criar Pergunta</Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <TextField name="disciplina_id" value={filtros.disciplina_id || ''} onChange={handleFiltroChange} label="Disciplina" variant="outlined" size="small" fullWidth />
          <TextField name="classe_id" value={filtros.classe_id || ''} onChange={handleFiltroChange} label="Classe" variant="outlined" size="small" fullWidth />
          <TextField name="epoca_id" value={filtros.epoca_id || ''} onChange={handleFiltroChange} label="Época" variant="outlined" size="small" fullWidth />
          <TextField name="nivel_ensino" value={filtros.nivel_ensino || ''} onChange={handleFiltroChange} label="Nível" variant="outlined" size="small" fullWidth />
        </Box>
        <TableContainer component={Paper} sx={{ mb: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Enunciado</TableCell>
                <TableCell>Disciplina</TableCell>
                <TableCell>Classe</TableCell>
                <TableCell>Época</TableCell>
                <TableCell>Nível</TableCell>
                <TableCell>Resposta Correta</TableCell>
                <TableCell>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(Array.isArray(perguntas) ? perguntas : []).map(p => (
                <TableRow key={p.id}>
                  <TableCell>{typeof p.enunciado === 'string' && p.enunciado.length > 60 ? p.enunciado.slice(0, 60) + '...' : p.enunciado}</TableCell>
                  <TableCell>{p.disciplina_id}</TableCell>
                  <TableCell>{p.classe_id}</TableCell>
                  <TableCell>{p.epoca_id}</TableCell>
                  <TableCell>{p.nivel_ensino}</TableCell>
                  <TableCell>{p.respostaCorreta}</TableCell>
                  <TableCell>
                    <Button variant="outlined" size="small" sx={{ mr: 1 }} onClick={() => abrirEditarPergunta(p)}>Editar</Button>
        {/* Modal de edição de pergunta */}
        <Dialog open={editarOpen} onClose={() => setEditarOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Editar Pergunta</DialogTitle>
          <DialogContent>
            <Box sx={{ mb: 2 }}>
              <strong>Edite os campos abaixo e clique em Salvar para atualizar a pergunta.</strong>
            </Box>
            {perguntaEditar && (
              <Box>
                <TextField
                  label="Enunciado"
                  name="enunciado"
                  value={perguntaEditar.enunciado}
                  onChange={handleEditarPerguntaChange}
                  multiline
                  minRows={2}
                  fullWidth
                  margin="normal"
                />
                <TextField label="Disciplina" name="disciplina_id" value={perguntaEditar.disciplina_id} onChange={handleEditarPerguntaChange} fullWidth margin="normal" />
                <TextField label="Classe" name="classe_id" value={perguntaEditar.classe_id} onChange={handleEditarPerguntaChange} fullWidth margin="normal" />
                <TextField label="Época" name="epoca_id" value={perguntaEditar.epoca_id} onChange={handleEditarPerguntaChange} fullWidth margin="normal" />
                <TextField label="Nível" name="nivel_ensino" value={perguntaEditar.nivel_ensino} onChange={handleEditarPerguntaChange} fullWidth margin="normal" />
                <Box sx={{ mt: 2 }}>
                  <strong>Alternativas:</strong>
                  {perguntaEditar.alternativas.map((alt, idx) => (
                    <Box key={alt.letra} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <span style={{ width: 20 }}>{alt.letra}:</span>
                      <TextField
                        value={alt.texto}
                        onChange={e => handleEditarAlternativaChange(idx, 'texto', e.target.value)}
                        placeholder={`Alternativa ${alt.letra}`}
                        size="small"
                        sx={{ flex: 1, mr: 1 }}
                      />
                      <FormControlLabel
                        control={<Radio checked={alt.correta} onChange={() => handleEditarCorretaChange(idx)} />}
                        label="Correta"
                      />
                    </Box>
                  ))}
                </Box>
                {erroEditar && <Box sx={{ color: 'red', mt: 1 }}>{erroEditar}</Box>}
                {sucessoEditar && <Box sx={{ color: 'green', mt: 1 }}>{sucessoEditar}</Box>}
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditarOpen(false)} color="primary" variant="outlined">Cancelar</Button>
            <Button onClick={salvarEdicaoPergunta} color="primary" variant="contained" disabled={editando}>{editando ? 'Salvando...' : 'Salvar'}</Button>
          </DialogActions>
        </Dialog>
                    <Button variant="outlined" color="error" size="small" sx={{ mr: 1 }} onClick={() => handleApagarPergunta(p.id)}>Apagar</Button>
        {/* Modal de confirmação de exclusão */}
        <Dialog open={confirmDialogOpen} onClose={() => setConfirmDialogOpen(false)}>
          <DialogTitle>Confirmar Exclusão</DialogTitle>
          <DialogContent>
            Tem certeza que deseja apagar esta pergunta?
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmDialogOpen(false)} color="primary" variant="outlined">Cancelar</Button>
            <Button onClick={confirmarApagarPergunta} color="error" variant="contained">Apagar</Button>
          </DialogActions>
        </Dialog>
                    <Button variant="outlined" size="small" onClick={() => handleVerDetalhes(p)}>Ver Detalhes</Button>
        {/* Modal de detalhes da pergunta */}
        <Dialog open={detalhesOpen} onClose={() => setDetalhesOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Detalhes da Pergunta</DialogTitle>
          <DialogContent>
            {perguntaDetalhes && (
              <Box>
                <strong>Enunciado:</strong>
                <Box sx={{ mb: 2 }}>{perguntaDetalhes.enunciado}</Box>
                <strong>Disciplina:</strong> {perguntaDetalhes.disciplina_id}<br />
                <strong>Classe:</strong> {perguntaDetalhes.classe_id}<br />
                <strong>Época:</strong> {perguntaDetalhes.epoca_id}<br />
                <strong>Nível:</strong> {perguntaDetalhes.nivel_ensino}<br />
                <strong>Alternativas:</strong>
                <Box sx={{ mt: 1, mb: 2 }}>
                  {perguntaDetalhes.alternativas.map((alt, idx) => (
                    <Box key={alt.letra} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <span style={{ width: 20 }}>{alt.letra}:</span>
                      <span style={{ marginLeft: 8 }}>{alt.texto}</span>
                      {perguntaDetalhes.respostaCorreta === alt.letra && (
                        <span style={{ color: 'green', marginLeft: 12 }}><strong>(Correta)</strong></span>
                      )}
                    </Box>
                  ))}
                </Box>
                <strong>Resposta Correta:</strong> {perguntaDetalhes.respostaCorreta}
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDetalhesOpen(false)} color="primary" variant="contained">Fechar</Button>
          </DialogActions>
        </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Pagination count={totalPaginas} page={pagina} onChange={(_, value) => handlePaginaChange(value)} color="primary" />
        </Box>
        <Dialog open={modalAberto} onClose={fecharModal} maxWidth="sm" fullWidth>
          <DialogTitle>Criar Pergunta</DialogTitle>
          <DialogContent>
            <TextField
              label="Enunciado"
              name="enunciado"
              value={novaPergunta.enunciado}
              onChange={handleNovaPerguntaChange}
              multiline
              minRows={2}
              fullWidth
              margin="normal"
            />
            <TextField label="Disciplina" name="disciplina_id" value={novaPergunta.disciplina_id} onChange={handleNovaPerguntaChange} fullWidth margin="normal" />
            <TextField label="Classe" name="classe_id" value={novaPergunta.classe_id} onChange={handleNovaPerguntaChange} fullWidth margin="normal" />
            <TextField label="Época" name="epoca_id" value={novaPergunta.epoca_id} onChange={handleNovaPerguntaChange} fullWidth margin="normal" />
            <TextField label="Nível" name="nivel_ensino" value={novaPergunta.nivel_ensino} onChange={handleNovaPerguntaChange} fullWidth margin="normal" />
            <Box sx={{ mt: 2 }}>
              <strong>Alternativas:</strong>
              {novaPergunta.alternativas.map((alt, idx) => (
                <Box key={alt.letra} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <span style={{ width: 20 }}>{alt.letra}:</span>
                  <TextField
                    value={alt.texto}
                    onChange={e => handleAlternativaChange(idx, 'texto', e.target.value)}
                    placeholder={`Alternativa ${alt.letra}`}
                    size="small"
                    sx={{ flex: 1, mr: 1 }}
                  />
                  <FormControlLabel
                    control={<Radio checked={alt.correta} onChange={() => handleCorretaChange(idx)} />}
                    label="Correta"
                  />
                </Box>
              ))}
            </Box>
            {erroModal && <Box sx={{ color: 'red', mt: 1 }}>{erroModal}</Box>}
          </DialogContent>
          <DialogActions>
            <Button onClick={handleSalvarPergunta} disabled={salvando} variant="contained" color="primary">{salvando ? 'Salvando...' : 'Salvar'}</Button>
            <Button onClick={fecharModal} disabled={salvando} variant="outlined">Cancelar</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default PerguntasAdmin;
