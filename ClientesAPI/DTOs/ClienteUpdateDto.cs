using System.ComponentModel.DataAnnotations;

namespace ClientesAPI.DTOs;

public class ClienteUpdateDto
{
    [Required(ErrorMessage = "El nombre es obligatorio.")]
    [StringLength(100)]
    public string Nombre { get; set; } = string.Empty;

    [Required(ErrorMessage = "El correo electrónico es obligatorio.")]
    [EmailAddress]
    [StringLength(100)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "El estado es obligatorio.")]
    [RegularExpression("^(Activo|Inactivo|Pendiente)$", ErrorMessage = "El estado debe ser 'Activo', 'Inactivo' o 'Pendiente'.")]
    public string Estado { get; set; } = string.Empty;
}