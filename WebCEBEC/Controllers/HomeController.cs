using iTextSharp.text;
using iTextSharp.text.pdf;
using Newtonsoft.Json;
using OfficeOpenXml;
using OfficeOpenXml.Style;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Web;
using System.Web.Mvc;
using WebCEBEC.Entidades;
 
//maso
namespace WebCEBEC.Controllers
{
    public class HomeController : Controller
    {
         
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }
         

        //Prueba Tecnica 
        public ActionResult ActivacionCuenta()
        {
            return View();
        }
        public ActionResult GestionUsuario()
        {
            return View();
        }

        public ActionResult PerfilUsuario()
        {
            return View();
        }
        public ActionResult CuentaBloqueada()
        {
            return View();
        }

        [HttpPost]
        public JsonResult ValidacionLogin(EnUsuario poUsuario)
        {
            string mensaje = "";
            int resultado = 0;
            string idUsuario = "";
            bool cuentaBloqueada = false;
            string tiempoDesbloqueo = "";
            string emailUsuario = "";

            try
            {
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                using (SqlCommand cmd = new SqlCommand("sp_LoginUsuario", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    // Parámetros de entrada
                    cmd.Parameters.Add("@Usuario", SqlDbType.VarChar, 50).Value = poUsuario.Usuario;
                    cmd.Parameters.Add("@Clave", SqlDbType.VarChar, 100).Value = poUsuario.Clave;

                    // Parámetros de salida
                    cmd.Parameters.Add("@Mensaje", SqlDbType.VarChar, 500).Direction = ParameterDirection.Output;
                    cmd.Parameters.Add("@IdUsuario", SqlDbType.VarChar, 20).Direction = ParameterDirection.Output;
                    cmd.Parameters.Add("@Bloqueado", SqlDbType.Bit).Direction = ParameterDirection.Output;
                    cmd.Parameters.Add("@TiempoDesbloqueo", SqlDbType.DateTime).Direction = ParameterDirection.Output;
                    cmd.Parameters.Add("@Email", SqlDbType.VarChar, 100).Direction = ParameterDirection.Output;

                    con.Open();
                    cmd.ExecuteNonQuery();

                    // Obtener valores de salida
                    mensaje = cmd.Parameters["@Mensaje"].Value?.ToString() ?? "";
                    idUsuario = cmd.Parameters["@IdUsuario"].Value?.ToString() ?? "";
                    cuentaBloqueada = Convert.ToBoolean(cmd.Parameters["@Bloqueado"].Value ?? false);
                    tiempoDesbloqueo = (cmd.Parameters["@TiempoDesbloqueo"].Value != DBNull.Value)
                        ? Convert.ToDateTime(cmd.Parameters["@TiempoDesbloqueo"].Value).ToString("yyyy-MM-ddTHH:mm:ss")
                        : "";
                    emailUsuario = cmd.Parameters["@Email"].Value?.ToString() ?? "";
                }

                // Lógica mejorada para determinar éxito
                // Validación modificada según tu requerimiento
                resultado = (mensaje.ToLower().Contains("login exitoso")) ? 1 : 0;

                // Si es login exitoso, establecer sesión
                if (resultado == 1)
                {
                    Session["UsuarioLogueado"] = poUsuario.Usuario;
                    Session["IdUsuario"] = idUsuario;
                }
           
                // Depuración
                System.Diagnostics.Debug.WriteLine($"Resultado: {resultado} | Mensaje: {mensaje} | ID Usuario: {idUsuario}");
                Session["IdUsuario"] = idUsuario;
                
                return Json(new
                {
                    resultado = resultado,
                    mensaje = mensaje,
                    idUsuario = idUsuario,
                    cuentaBloqueada = cuentaBloqueada,
                    tiempoDesbloqueo = tiempoDesbloqueo
                }, JsonRequestBehavior.AllowGet);

            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"Error: {ex.Message}");
                return Json(new
                {
                    resultado = 0,
                    mensaje = "Error en el sistema. Por favor intente nuevamente.",
                    idUsuario = "",
                    cuentaBloqueada = false,
                    tiempoDesbloqueo = ""
                }, JsonRequestBehavior.AllowGet);

            }
        }
        private void EnviarCorreoBloqueo(string emailDestino, string usuario)
        {
            try
            {
                MailMessage mail = new MailMessage();
                mail.From = new MailAddress("no-reply@tudominio.com");
                mail.To.Add(emailDestino);
                mail.Subject = "Alerta: Tu cuenta ha sido bloqueada temporalmente";

                mail.IsBodyHtml = true;
                mail.Body = $@"
                <html>
                <body>
                    <h2>Alerta de Seguridad</h2>
                    <p>Hola {usuario},</p>
                    <p>Tu cuenta ha sido bloqueada temporalmente debido a múltiples intentos fallidos de inicio de sesión.</p>
                    <p>Por motivos de seguridad, tu cuenta estará bloqueada por 15 minutos.</p>
                    <p>Si no fuiste tú quien intentó acceder a tu cuenta, por favor contacta inmediatamente al área de soporte.</p>
                    <br>
                    <p>Atentamente,</p>
                    <p>El equipo de seguridad</p>
                </body>
                </html>";

                using (SmtpClient smtp = new SmtpClient())
                {
                    smtp.Send(mail);
                }
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"Error al enviar correo: {ex.Message}");
                // Considera registrar el error de manera más robusta
            }
        }


        [HttpPost]
        public JsonResult ObtenerDatosPersona(int idPersona)
        {
            try
            {
                Persona persona = new Persona();

                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                {
                    using (SqlCommand cmd = new SqlCommand("sp_ObtenerDatosPersona", con))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;
                        cmd.Parameters.AddWithValue("@IdPersona", idPersona);

                        con.Open();
                        using (SqlDataReader reader = cmd.ExecuteReader())
                        {
                            if (reader.Read())
                            {
                                persona.Nombre = reader["nombre"].ToString();
                                persona.PrimerApellido = reader["primer_apellido"].ToString();
                                persona.SegundoApellido = reader["segundo_apellido"].ToString();
                                persona.TipoDocumento = reader["tipo_documento"].ToString();
                                persona.NumeroDocumento = reader["numero_documento"].ToString();
                                persona.FechaNacimiento = reader["fecha_nacimiento"].ToString();
                                persona.Nacionalidad = reader["nacionalidad"].ToString();
                                persona.Sexo = reader["sexo"].ToString();
                                persona.EmailPrincipal = reader["email_principal"].ToString();
                                persona.EmailSecundario = reader["email_secundario"].ToString();
                                persona.TelefonoMovil = reader["telefono_movil"].ToString();
                                persona.TelefonoSecundario = reader["telefono_secundario"].ToString();
                                persona.Estado = reader["estado"].ToString();
                            }
                            else
                            {
                                return Json(new { success = false, message = "Perfil no encontrado" });
                            }
                        }
                    }
                }

                return Json(new
                {
                    success = true,
                    nombre = persona.Nombre,
                    primerApellido = persona.PrimerApellido,
                    segundoApellido = persona.SegundoApellido,
                    tipoDocumento = persona.TipoDocumento,
                    numeroDocumento = persona.NumeroDocumento,
                    fechaNacimiento = persona.FechaNacimiento,
                    nacionalidad = persona.Nacionalidad,
                    sexo = persona.Sexo == "M" ? "Masculino" : "Femenino",
                    emailPrincipal = persona.EmailPrincipal,
                    emailSecundario = persona.EmailSecundario,
                    telefonoMovil = persona.TelefonoMovil,
                    telefonoSecundario = persona.TelefonoSecundario,
                    estado = persona.Estado
                });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

    }


}


