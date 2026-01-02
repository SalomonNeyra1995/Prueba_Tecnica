using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Entidades
{
    public class EnUsuario
    {
        public int IdUsuario { get; set; }
        public int idRol { get; set; }
        public string Nombres { get; set; }
        public string Dni { get; set; }
        public string Correo { get; set; }
        public string Usuario { get; set; }
        public string Contraseña { get; set; }
        public string bEstado { get; set; }
        public string bEliminado { get; set; }
   
        public string Clave { get; set; }


        public string Nombre { get; set; }
        public string Categoria { get; set; }
        public int Cantidad { get; set; }
        public decimal Precio { get; set; }




        public int IdProducto { get; set; }
        public int Stock { get; set; }
        public string EstadoStock { get; set; }
        public decimal PrecioCompra { get; set; }
        public decimal PrecioVenta { get; set; }
     
        public string CategoriaDescripcion { get; set; }

        public string TipoProducto { get; set; }
        

 

        //public int idTipoUsuario { get; set; }
        //public string Tipo { get; set; }
    }
}