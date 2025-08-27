import React, { useState } from 'react';
import './tarefas.css';

function Tarefas() {
  const [formulario, setFormulario] = useState({
    titulo: '',
    descricao: '',
    vencimento: '',
  });

  const [tarefas, setTarefas] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const novaTarefa = {
      ...formulario,
      status: 'Pendente',
    };

    setTarefas((prev) => [...prev, novaTarefa]);

    setFormulario({
      titulo: '',
      descricao: '',
      vencimento: '',
    });
  };

  const toggleStatus = (index) => {
    setTarefas((prev) =>
      prev.map((tarefa, i) =>
        i === index
          ? {
              ...tarefa,
              status: tarefa.status === 'Pendente' ? 'Concluída' : 'Pendente',
            }
          : tarefa
      )
    );
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Criar Nova Tarefa</h1>

      <form onSubmit={handleSubmit} className="mb-5">
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input
            type="text"
            name="titulo"
            className="form-control"
            value={formulario.titulo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Descrição</label>
          <textarea
            name="descricao"
            className="form-control"
            value={formulario.descricao}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Data de vencimento</label>
          <input
            type="date"
            name="vencimento"
            className="form-control"
            value={formulario.vencimento}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Adicionar Tarefa
        </button>
      </form>

      <h2 className="mb-3">Lista de Tarefas</h2>

      {tarefas.length === 0 ? (
        <p>Nenhuma tarefa adicionada.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Título</th>
              <th>Descrição</th>
              <th>Vencimento</th>
              <th>Status</th>
              <th>Concluída?</th>
            </tr>
          </thead>
          <tbody>
            {tarefas.map((tarefa, index) => (
              <tr key={index} style={{
                  background:
                    tarefa.status === 'Concluída' ? 'green' : 'red',
                }}>
                <td>{index + 1}</td>
                <td
                  style={{
                    textDecoration:
                      tarefa.status === 'Concluída' ? 'line-through' : 'none',
                  }}
                >
                  {tarefa.titulo}
                </td>
                <td>{tarefa.descricao}</td>
                <td>{tarefa.vencimento}</td>
                <td>
                  <span
                    className={`badge ${
                      tarefa.status === 'Concluída'
                        ? 'bg-success'
                        : 'bg-warning text-dark'
                    }`}
                  >
                    {tarefa.status}
                  </span>
                </td>
                <td className="text-center">
                  <input
                    type="checkbox"
                    checked={tarefa.status === 'Concluída'}
                    onChange={() => toggleStatus(index)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Tarefas;
