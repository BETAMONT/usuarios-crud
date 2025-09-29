"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormularioUsuario({
  usuario = null,
  onSubmit,
  onCancel,
  isLoading = false,
}) {
  const [formData, setFormData] = useState({
    nombre: "",
    username: "",
    email: "",
    password: "",
    edad: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (usuario) {
      setFormData({
        nombre: usuario.nombre || "",
        username: usuario.username || "",
        email: usuario.email || "",
        password: "",
        edad: usuario.edad?.toString() || "",
      });
    }
  }, [usuario]);

  const validarFormulario = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    if (!formData.username.trim()) newErrors.username = "El username es requerido";
    if (!formData.email.trim()) newErrors.email = "El email es requerido";
    if (!usuario && !formData.password.trim()) newErrors.password = "La contraseña es requerida";
    if (formData.edad && (isNaN(formData.edad) || Number(formData.edad) < 0))
      newErrors.edad = "Edad inválida";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      const datos = { ...formData };
      if (!datos.password) delete datos.password;
      datos.edad = datos.edad ? Number(datos.edad) : null;
      onSubmit(datos);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  return (
    <form className="form-container neon-card" onSubmit={handleSubmit}>
      <h2>{usuario ? "Editar Usuario" : "Nuevo Usuario"}</h2>
      <div className="form-group">
        <Label htmlFor="nombre">Nombre</Label>
        <Input
          id="nombre"
          value={formData.nombre}
          onChange={(e) => handleInputChange("nombre", e.target.value)}
          className={errors.nombre ? "border-red-500" : ""}
          placeholder="Nombre completo"
        />
        {errors.nombre && (
          <span className="text-sm text-red-500">{errors.nombre}</span>
        )}
      </div>
      <div className="form-group">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          value={formData.username}
          onChange={(e) => handleInputChange("username", e.target.value)}
          className={errors.username ? "border-red-500" : ""}
          placeholder="Usuario único"
        />
        {errors.username && (
          <span className="text-sm text-red-500">{errors.username}</span>
        )}
      </div>
      <div className="form-group">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          className={errors.email ? "border-red-500" : ""}
          placeholder="Correo electrónico"
        />
        {errors.email && (
          <span className="text-sm text-red-500">{errors.email}</span>
        )}
      </div>
      <div className="form-group">
        <Label htmlFor="password">Contraseña</Label>
        <Input
          id="password"
          type="password"
          value={formData.password}
          onChange={(e) => handleInputChange("password", e.target.value)}
          className={errors.password ? "border-red-500" : ""}
          placeholder={usuario ? "Dejar en blanco para no cambiar" : "Contraseña"}
        />
        {errors.password && (
          <span className="text-sm text-red-500">{errors.password}</span>
        )}
      </div>
      <div className="form-group">
        <Label htmlFor="edad">Edad</Label>
        <Input
          id="edad"
          type="number"
          value={formData.edad}
          onChange={(e) => handleInputChange("edad", e.target.value)}
          className={errors.edad ? "border-red-500" : ""}
          placeholder="Edad"
          min="0"
        />
        {errors.edad && (
          <span className="text-sm text-red-500">{errors.edad}</span>
        )}
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={isLoading} className="flex-1 neon-btn">
          {isLoading ? "Guardando..." : usuario ? "Actualizar" : "Crear"}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
            className="neon-btn"
          >
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}