"use client";

import { useEffect, useState } from "react";
import { Cliente } from "../types/Cliente";
import Link from "next/link";

export default function Home() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [filtro, setFiltro] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarClientes() {
      try {
        const response = await fetch(
          "http://localhost:5195/api/Clientes"
        );

        if (!response.ok) {
          throw new Error("Error al obtener clientes");
        }

        const data = await response.json();
        setClientes(data);
      } catch (err) {
        setError("No se pudieron cargar los clientes");
      } finally {
        setLoading(false);
      }
    }

    cargarClientes();
  }, []);

  const clientesFiltrados = clientes.filter(
    (cliente) =>
      cliente.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      cliente.email.toLowerCase().includes(filtro.toLowerCase())
  );

  if (loading) {
    return <p>Cargando clientes...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  async function eliminarCliente(id: number) {
    const confirmar = confirm(
      "¿Está seguro de eliminar este cliente?"
    );

    if (!confirmar) {
      return;
    }

    const response = await fetch(
      `http://localhost:5195/api/Clientes/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      alert("Error al eliminar cliente");
      return;
    }

    alert("Cliente eliminado correctamente");

    setClientes(
      clientes.filter((cliente) => cliente.id !== id)
    );
  }

  return (
    <main>
      <h1>Listado de Clientes</h1>
      <Link href="/clientes/nuevo">
        Nuevo Cliente
      </Link>


      <input
        type="text"
        placeholder="Buscar por nombre o email"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        style={{
          marginBottom: "20px",
          padding: "8px",
          width: "300px",
        }}
      />

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid white", padding: "8px" }}>
              Nombre
            </th>
            <th style={{ border: "1px solid white", padding: "8px" }}>
              Email
            </th>
            <th style={{ border: "1px solid white", padding: "8px" }}>
              Estado
            </th>
            <th style={{ border: "1px solid white", padding: "8px" }}>
              Fecha Creación
            </th>
            <th style={{ border: "1px solid white", padding: "8px" }}>
              Acciones
            </th>
          </tr>
        </thead>

        <tbody>
          {clientesFiltrados.map((cliente) => (
            <tr key={cliente.id}>
              <td style={{ border: "1px solid white", padding: "8px" }}>
                {cliente.nombre}
              </td>

              <td style={{ border: "1px solid white", padding: "8px" }}>
                {cliente.email}
              </td>

              <td style={{ border: "1px solid white", padding: "8px" }}>
                {cliente.estado}
              </td>

              <td style={{ border: "1px solid white", padding: "8px" }}>
                {new Date(cliente.fechaCreacion).toLocaleDateString()}
              </td>
              <td style={{ border: "1px solid white", padding: "8px" }}>
                <Link href={`/clientes/${cliente.id}`}>
                  Editar
                </Link>

                {" | "}

                <button
                  onClick={() => eliminarCliente(cliente.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );

}