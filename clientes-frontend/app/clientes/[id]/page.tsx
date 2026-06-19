"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditarCliente() {
  const params = useParams();
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState("");

  useEffect(() => {
    async function cargarCliente() {
      const response = await fetch(
        `http://localhost:5195/api/Clientes/${params.id}`
      );

      if (!response.ok) {
        alert("No se pudo cargar el cliente");
        return;
      }

      const cliente = await response.json();

      setNombre(cliente.nombre);
      setEmail(cliente.email);
      setEstado(cliente.estado);
    }

    cargarCliente();
  }, [params.id]);

  async function actualizarCliente(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!nombre.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    if (!email.trim()) {
      alert("El email es obligatorio");
      return;
    }

    const response = await fetch(
      `http://localhost:5195/api/Clientes/${params.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          email,
          estado,
        }),
      }
    );

    if (!response.ok) {
      alert("Error al actualizar");
      return;
    }

    alert("Cliente actualizado correctamente");
    router.push("/");
  }

  return (
    <main>
      <h1>Editar Cliente</h1>

      <form onSubmit={actualizarCliente}>
        <div>
          <label>Nombre</label>
          <br />
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Estado</label>
          <br />
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </div>

        <br />

        <button type="submit">
          Guardar Cambios
        </button>
      </form>
    </main>
  );
}