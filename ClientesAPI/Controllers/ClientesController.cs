using ClientesAPI.Data;
using ClientesAPI.DTOs; 
using ClientesAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClientesAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClientesController : ControllerBase
{
    private readonly AppDbContext _context;

    public ClientesController(AppDbContext context)
    {
        _context = context;
    }

    //GET ALL: Obtener todos los clientes (Retorna lista de DTOs de lectura)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ClienteReadDto>>> GetClientes()
    {
        var clientes = await _context.Clientes.ToListAsync();

        var clientesDto = clientes.Select(c => new ClienteReadDto
        {
            Id = c.Id,
            Nombre = c.Nombre,
            Email = c.Email,
            Estado = c.Estado,
            FechaCreacion = c.FechaCreacion
        }).ToList();

        return Ok(clientesDto);
    }

    //GET BY ID: Obtener un cliente por ID (Retorna DTO de lectura)
    [HttpGet("{id}")]
    public async Task<ActionResult<ClienteReadDto>> GetCliente(int id)
    {
        var cliente = await _context.Clientes.FindAsync(id);

        if (cliente == null)
            return NotFound();

        var clienteDto = new ClienteReadDto
        {
            Id = cliente.Id,
            Nombre = cliente.Nombre,
            Email = cliente.Email,
            Estado = cliente.Estado,
            FechaCreacion = cliente.FechaCreacion
        };

        return Ok(clienteDto);
    }

    //POST: Crear un nuevo cliente (Recibe CreateDto, mapea a entidad, guarda y responde con DTO de lectura)
    [HttpPost]
    public async Task<ActionResult<ClienteReadDto>> CrearCliente(ClienteCreateDto clienteCreateDto)
    {
        // Mapeamos el DTO de entrada a la Entidad del Modelo para la Base de Datos
        var cliente = new Cliente
        {
            Nombre = clienteCreateDto.Nombre,
            Email = clienteCreateDto.Email,
            Estado = clienteCreateDto.Estado
            // Id y FechaCreacion se autogeneran en PostgreSQL
        };

        _context.Clientes.Add(cliente);
        await _context.SaveChangesAsync();

        // Mapeamos la entidad persistida al DTO de lectura para responderle a Next.js
        var clienteReadDto = new ClienteReadDto
        {
            Id = cliente.Id,
            Nombre = cliente.Nombre,
            Email = cliente.Email,
            Estado = cliente.Estado,
            FechaCreacion = cliente.FechaCreacion
        };

        return CreatedAtAction(
            nameof(GetCliente),
            new { id = clienteReadDto.Id },
            clienteReadDto);
    }

    //PUT: Actualizar un cliente existente (Recibe UpdateDto, mapea a entidad, guarda cambios, responde NoContent)
    [HttpPut("{id}")]
    public async Task<IActionResult> ActualizarCliente(int id, ClienteUpdateDto clienteUpdateDto)
    {
        var clienteExistente = await _context.Clientes.FindAsync(id);

        if (clienteExistente == null)
            return NotFound();

        // Trasladamos los cambios del DTO al registro existente de la BD
        clienteExistente.Nombre = clienteUpdateDto.Nombre;
        clienteExistente.Email = clienteUpdateDto.Email;
        clienteExistente.Estado = clienteUpdateDto.Estado;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    //DELETE: Eliminar un cliente por ID (Retorna NoContent)
    [HttpDelete("{id}")]
    public async Task<IActionResult> EliminarCliente(int id)
    {
        var cliente = await _context.Clientes.FindAsync(id);

        if (cliente == null)
            return NotFound();

        _context.Clientes.Remove(cliente);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    //GET BUSCAR: Buscar clientes por nombre o email (Recibe término de búsqueda, retorna lista de DTOs de lectura)
    [HttpGet("buscar")]
    public async Task<ActionResult<IEnumerable<ClienteReadDto>>> Buscar([FromQuery] string termino)
    {
        // Si no mandan término, devolvemos vacío o puedes devolver todos
        if (string.IsNullOrWhiteSpace(termino))
            return Ok(new List<ClienteReadDto>());

        var terminoLower = termino.ToLower();

        var clientes = await _context.Clientes
            .Where(c => c.Nombre.ToLower().Contains(terminoLower) || 
                        c.Email.ToLower().Contains(terminoLower))
            .ToListAsync();

        var clientesDto = clientes.Select(c => new ClienteReadDto
        {
            Id = c.Id,
            Nombre = c.Nombre,
            Email = c.Email,
            Estado = c.Estado,
            FechaCreacion = c.FechaCreacion
        }).ToList();

        return Ok(clientesDto);
    }
}