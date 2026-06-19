using System.ComponentModel.DataAnnotations;

namespace ClientesAPI.DTOs;

public class ClienteCreateDto
{
    [Required(ErrorMessage = "El nombre es obligatorio.")]
    [StringLength(100, ErrorMessage = "El nombre no puede superar los 100 caracteres.")]
    public string Nombre { get; set; } = string.Empty;

    [Required(ErrorMessage = "El correo electrónico es obligatorio.")]
    [EmailAddress(ErrorMessage = "El formato del correo electrónico no es válido.")]
    [StringLength(100)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "El estado es obligatorio.")]
    [RegularExpression("^(Activo|Inactivo|Pendiente)$", ErrorMessage = "El estado debe ser 'Activo', 'Inactivo' o 'Pendiente'.")]
    public string Estado { get; set; } = string.Empty;
}