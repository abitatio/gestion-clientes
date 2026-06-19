"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NuevoCliente() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState("Activo");

  async function guardarCliente(e: React.FormEvent) {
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
      "http://localhost:5195/api/Clientes",
      {
        method: "POST",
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
      alert("Error al guardar cliente");
      return;
    }

    router.push("/");
  }

  return (
    <main>
      <h1>Nuevo Cliente</h1>

      <form onSubmit={guardarCliente}>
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
          </select>
        </div>

        <br />

        <button type="submit">
          Guardar
        </button>
      </form>
    </main>
  );
}