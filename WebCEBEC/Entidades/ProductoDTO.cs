using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Entidades
{
    public class ProductoDTO
    {
        public int IdProducto { get; set; }
        public string Nombre { get; set; }
        public int Stock { get; set; }
        public decimal PrecioCompra { get; set; }
        public decimal PrecioVenta { get; set; }
        public string Categoria { get; set; }
    }
}