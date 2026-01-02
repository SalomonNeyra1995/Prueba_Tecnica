$(document).ready(function () { 

    $("input[name*='solo_letras']").fn_util_validarLetras();
    $("input[name*='solo_numeros']").fn_util_validarNumeros("POS");

    //********************************************
    // Acciones Menu
    //********************************************
    var menu_ul = $('.cssMenu > li > ul'),
    	menu_a  = $('.cssMenu > li > a');	
    	
    menu_ul.hide();
    menu_a.click(function(e) {
    	e.preventDefault();
    	if(!$(this).hasClass('active')) {
    		menu_a.removeClass('active');
    		menu_ul.filter(':visible').slideUp('normal');
    		$(this).addClass('active').next().stop(true,true).slideDown('normal');
    	} else {
    		$(this).removeClass('active');
    		$(this).next().stop(true,true).slideUp('normal');
    	}
    });

    //********************************************
    // Mostramos el Menu lateral
    //********************************************
    if($(window).width() >= 663){
    	
    	$("#dvMenuLatCont").toggle();
    }
    			
    //********************************************
    // Ocultar Menu Lateral
    //********************************************
    $( "#btnCabMenu" ).click(function() {
    	$("#dvMenuLatCont").toggle();
    	fn_setearTamanos();
    });
    fn_setearTamanos();


    //********************************************
    // Redimensionar Pantalla
    //********************************************
    $(window).resize(function() {
    	fn_setearTamanos();
    });	
});


//********************************************
// fn_setearTamanos
//********************************************	
function fn_setearTamanos(){	
	$("#dvCuerpoCont").css("height", ($(window).height()-111)+"px");		
	if ( $("#dvMenuLatCont").css('display') == 'none' ){				
		$("#dvCuerpoCont").css("margin-left","0");
		$("#dvCuerpoCont").css("width",($(window).width()-20)+"px");				
		$("#dvPie").css("left","0");
		$("#dvPie").css("width","100%");				
	}else{			
		$("#dvCuerpoCont").css("margin-left","200px");
		$("#dvCuerpoCont").css("width", ($(window).width()-220)+"px");				
		$("#dvPie").css("left","200px");
		$("#dvPie").css("width", ($(window).width()-200)+"px");				
	}
}

//**************************************************
// ALERTAS => fn_util_alert()
// Parámetros:	
//		pTitulo => Titulo de la alerta - NULL
//		pMensaje => Mensaje de la alerta - NOT NULL
//		pTipo => Tipo de la alerta:
//					E => ERROR
//					W => WARNING
//					I => INFO
//					S => SUCCESS
//		pTiempo => Tiempo de permanencia
//**************************************************
function fn_util_alert(pTitulo, pMensaje, pTipo, pTiempo){
	
	var sEstiloAlerta = "css-alert-info";
	var sTitulo = "Informativo ";
	if(pTipo == "E"){ sEstiloAlerta = "css-alert-error"; sTitulo = "Error "; }
	if(pTipo == "W"){ sEstiloAlerta = "css-alert-warning"; sTitulo = "Advertencia "; }
	if(pTipo == "S"){ sEstiloAlerta = "css-alert-success"; sTitulo = "Conforme "; }
	
	if($.trim(pTitulo) != "") sTitulo = pTitulo;
	
	var iTiempo = 5;
	if(!isNaN(pTiempo)) iTiempo = parseInt(pTiempo);
	if($.trim(pTiempo)=="0") iTiempo = 5;
	
	var sId = "dvAlerta_"+Math.floor((Math.random() * 100) + 1);
	
	if($("[id^='"+ sId +"']").length > 0){	
		$( "#"+sId ).remove();
		fn_util_alert(pTitulo, pMensaje, pTipo, pTiempo);
	}else{
		var sAlert = "";
		sAlert += "<div id='"+sId+"' class='css-alert-contenedor'>";
		sAlert += "<div class='css-alert "+sEstiloAlerta+"'>";
		sAlert += "<a href='#' class='close' title='Cerrar' onclick='$(\"#"+sId+"\").remove();';>x</a>";
		sAlert += "<strong>"+sTitulo+"</strong> &nbsp; "+pMensaje+"";
		sAlert += "</div>";
		sAlert += "</div>";
	
		$( "body" ).append(sAlert);
		$( "#"+sId ).delay( iTiempo*1000 ).fadeOut( "slow", function() {
			$(this).remove();
		});		
	}

}


//**************************************************
// ALERTAS => fn_util_bloquearPantalla()
// Parámetros:	
//		pMensaje => Mensaje del cargando
//**************************************************
function fn_util_bloquearPantalla(pMensaje){
	$("#dvBloqueo").show();
	$("#dvBloqueoCont").show();		
	if($.trim(pMensaje)=="") pMensaje = "cargando..."
	$("#dvBloqueoMsg").html(pMensaje);	
}
function fn_util_desbloquearPantalla(){
	$("#dvBloqueo").hide();
	$("#dvBloqueoCont").hide();	
}


//****************************************************************
// Funcion		:: 	fn_util_lPad
// Descripciónn	::	Funcion utilitaria LPAD
//****************************************************************
function fn_util_lPad(str, max, caracter) {
    str = str.toString();
    return str.length < max ? fn_util_lPad(caracter + str, max) : str;
}


var vg_sTodosCaracteres = ' !#$%&\()*+,./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnñopqrstuvwxyzáéíóú {|}~-';
var vg_sSoloLetras = 'abcdefghijklmnñopqrstuvwxyzáéíóú ';
var vg_sAlfaNumerico = '-1234567890abcdefghijklmnñopqrstuvwxyzáéíóú ';
var vg_sAlfaNumericoPositivos = '1234567890abcdefghijklmnñopqrstuvwxyzáéíóú ';
var vg_sSoloNumerosPos = '1234567890';
var vg_sSoloNumerosNeg = '-1234567890';
var vg_sSoloNumerosDecimalesPos = '1234567890.';
var vg_sSoloNumerosDecimalesNeg = '-1234567890.';
var vg_sRazonSocial = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÓÚáéíóú . -°/&´()""ª@';
var vg_sDireccion = ' (),.0123456789:;ABCDEFGHIJKLMNOPQRSTUVWXYZ_`abcdefghijklmnñopqrstuvwxyzáéíóúÁÉÍÓÚ/-';
/***********************************************************************
 * jQuery fn_util_validarLetras function
 * Version 2
 * Validar Letras
 **********************************************************************/
(function (a) {
    a.fn.fn_util_validarLetras = function () {
        var id = jQuery(this).attr("id");
        a(this).on({
            keypress: function (a) {
                var c = a.which,
                    d = a.keyCode,
                    e = String.fromCharCode(c).toLowerCase(),
                    f = vg_sSoloLetras;
                (-1 != f.indexOf(e) || 9 == d || 37 != c && 37 == d || 39 == d && 39 != c || 8 == d || 46 == d && 46 != c) && 161 != c || a.preventDefault()
            },
            focusout: function (a) {
                var pDiferente = new RegExp("[" + vg_sSoloLetras + "]", 'gi');
                var sDiferente = vg_sTodosCaracteres.replace(pDiferente, '');
                var pFinal = new RegExp("[" + sDiferente + "]", 'gi');
                var sFinal = jQuery(this).val();
                sFinal = sFinal.replace(pFinal, '');
                jQuery(this).val(sFinal);
            }
        })
    }
})(jQuery);
/***********************************************************************
 * jQuery fn_util_validarAlfaNumerico function
 * Version 2
 * Validar Letras y Numeros
 **********************************************************************/
(function (a) {
    a.fn.fn_util_validarAlfaNumerico = function (bValidarEspacio = false) {
        var id = jQuery(this).attr("id");
        a(this).on({
            keypress: function (a) {
                var c = a.which,
                    d = a.keyCode,
                    e = String.fromCharCode(c).toLowerCase(),
                    f = vg_sAlfaNumerico;
                (-1 != f.indexOf(e) || 9 == d || 37 != c && 37 == d || 39 == d && 39 != c || 8 == d || 46 == d && 46 != c) && 161 != c || a.preventDefault()
            },
			keyup: function(a){
				if(bValidarEspacio){
					$(this).val($(this).val().replaceAll(" ", ""))
				}
				
			},
            focusout: function (a) {
                var pDiferente = new RegExp("[" + vg_sAlfaNumerico + "]", 'gi');
                var sDiferente = vg_sTodosCaracteres.replace(pDiferente, '');
                var pFinal = new RegExp("[" + sDiferente + "]", 'gi');
                var sFinal = jQuery(this).val();
                sFinal = sFinal.replace(pFinal, '');
                jQuery(this).val(sFinal);
            }
        })
    }
})(jQuery);
/***********************************************************************
 * jQuery fn_util_validarNumeros function
 * Version 2
 * Validar Números => Parametro: POS => Positivos | NEG => NEGATIVOS
 **********************************************************************/
var vg_TipoNumero;
(function (a) {    
    a.fn.fn_util_validarNumeros = function (pTipo) {
        var id = jQuery(this).attr("id");
        a(this).on({
            blur: function () {
                var valor = $(this).val();

                if (valor == '') {
                    $(this).val('');
                }

                //Valida Tipo NEG o POS                
                if ($.trim(pTipo) == "POS") {
                    vg_TipoNumero = vg_sSoloNumerosPos;
                } else {
                    vg_TipoNumero = vg_sSoloNumerosNeg;
                }
                var pDiferente = new RegExp("[" + vg_TipoNumero + "]", 'gi');
                var sDiferente = vg_sTodosCaracteres.replace(pDiferente, '');
                var pFinal = new RegExp("[" + sDiferente + "]", 'gi');
                var sFinal = jQuery(this).val();
                sFinal = sFinal.replace(pFinal, '');
                jQuery(this).val(sFinal);
                
                //Valida si es numero valido
                if ($.isNumeric(valor)) {
                    $(this).val(valor);
                } else {
                    $(this).val("");
                }
                
            },
            keypress: function (a) {

                //Valida Tipo NEG o POS                
                if ($.trim(pTipo) == "POS") {
                    vg_TipoNumero = vg_sSoloNumerosPos;
                } else {
                    vg_TipoNumero = vg_sSoloNumerosNeg;
                }

                var c = a.which,//c dfgdfgdfgdfg
                    d = a.keyCode,
                    e = String.fromCharCode(c).toLowerCase(),
                    f = vg_TipoNumero;
                (-1 != f.indexOf(e) || 9 == d || 37 != c && 37 == d || 39 == d && 39 != c || 8 == d || 46 == d && 46 != c) && 161 != c || a.preventDefault()

                //Validar el negativo
                var valor = $(this).val();
                if ((valor.indexOf('-') != -1) && e == '-') {
                    a.preventDefault();
                }
            }
        })
    }
})(jQuery);
/***********************************************************************
 * jQuery fn_util_validarPersonalizado function
 * Version 2
 * Validar Personalizado
 **********************************************************************/
(function (a) {
    a.fn.fn_util_validaPersonalizado = function (sValidar) {
        var id = jQuery(this).attr("id");
        a(this).on({
            keypress: function (a) {
                var c = a.which,
                    d = a.keyCode,
                    e = String.fromCharCode(c).toLowerCase(),
                    f = sValidar;
                (-1 != f.indexOf(e) || 9 == d || 37 != c && 37 == d || 39 == d && 39 != c || 8 == d || 46 == d && 46 != c) && 161 != c || a.preventDefault()
            },
            focusout: function (a) {
                var pDiferente = new RegExp("[" + sValidar + "]", 'gi');
                var sDiferente = vg_sTodosCaracteres.replace(pDiferente, '');
                var pFinal = new RegExp("[" + sDiferente + "]", 'gi');
                var sFinal = jQuery(this).val();
                sFinal = sFinal.replace(pFinal, '');
                jQuery(this).val(sFinal);
            }
        })
    }
})(jQuery);
/***********************************************************************
 * jQuery fn_util_validarCampoDecimal function
 * Version 2
 * Validar Decimales: cantidad decimal, signo de puntuacion (',' - '.' ), cantidad de enteros
 **********************************************************************/
(function (a) {
    var vg_TipoNumeroDecimal;
    a.fn.fn_util_validaEnteroDecimal = function (pLongitudEntero = 8, pLongitudDecimal = 2) {
        var caracter = ".";
      
        a(this).on({
            keypress: function (e) {
                if (isNaN($(this).val())) {
                    $(this).val("");
                } else {
                    var key = e.keyCode ? e.keyCode : e.which;
                    if ((key > 47 && key < 58) || key == 46) {
                        var texto = $(this).val().toString();
                        var mousePos = $(this).fn_util_obtenerPosicionCursor()
                        var puntoPos = texto.indexOf(caracter);
                        var split = texto.split(caracter);

                        if (((texto.includes(caracter) || texto.indexOf(caracter) == 0) && key == 46) ||
                            (split[0].length >= pLongitudEntero && key != 46 && (mousePos <= puntoPos || puntoPos == -1)) ||
                            (key != 46 && mousePos > puntoPos && split.length > 1 && split[1].length >= pLongitudDecimal))
                            return false;

                    } else {
                        return false;
                    }
                    return true;
                }
                
            },
            blur: function () {
                if ($(this).val() == "")
                    $(this).val("0.00");
            },
            keyup: function (e) {
                if (isNaN($(this).val())) {
                    $(this).val("");
                } else {
                    var texto = $(this).val().toString();
                    var split = texto.split(caracter);
                    if (split[0].length > pLongitudEntero || (split.length > 1 && split[1].length > pLongitudDecimal)) {
                        var numEnt = "";
                        var numDec = "";
                        if (split[0].length > pLongitudEntero) {
                            numEnt = split[0].substr(0, pLongitudEntero);
                        }
                        if (split.length > 1 && split[1].length > pLongitudDecimal) {
                            numDec = "." + split[1].substr(0, pLongitudDecimal)
                        }
                        $(this).val(numEnt + numDec);
                    } else {
                        var key = e.keyCode ? e.keyCode : e.which;
                        var mousePos = $(this).fn_util_obtenerPosicionCursor()
                        if (key == 46 && split.length > 1 && split[1].length > pLongitudDecimal) {
                            var decimal = split[1].substr(0, pLongitudDecimal);
                            $(this).val(split[0] + '' + decimal);
                            return false;
                        }
                        if (split[0].length > pLongitudEntero && split.length == 1) {
                            $(this).val(split[0].substr(0, pLongitudEntero));
                        } else if ((key == 46 || key == 110) && split[1].length > pLongitudDecimal) {
                            var decimal = $(this).val().substr(mousePos, pLongitudDecimal)
                            $(this).val(split[0] + caracter + decimal)
                        }
                    }
                }
                
            }
        });

    };
    a.fn.fn_util_validaDecimal = function (pLongitud, pTipo) {
        var id = jQuery(this).attr("id");
        var caracter = ".";
        jQuery(this).addClass("css_textoDecimal");
        a(this).on({
            blur: function () {
                var valor = $(this).val();
                $(this).val(fn_util_ValidaMonto(valor, pLongitud));
            },
            keypress: function (event) {
                var valor = $(this).val();

                //TIPO => POS o NEG                
                if ($.trim(pTipo)=="POS") {
                    vg_TipoNumeroDecimal = vg_sSoloNumerosDecimalesPos;
                }else{
                    vg_TipoNumeroDecimal = vg_sSoloNumerosDecimalesNeg;
                }

                var c = event.which,
                    d = event.keyCode,
                    e = String.fromCharCode(c).toLowerCase(),
                    f = vg_TipoNumeroDecimal + caracter;

                (-1 != f.indexOf(e) || 9 == d || 37 != c && 37 == d || 39 == d && 39 != c || 8 == d || 46 == d && 46 != c) && 161 != c || event.preventDefault();

                var key = String.fromCharCode(event.which);
                var position = $(this).fn_util_obtenerPosicionCursor() - 1;

                //alert(position + "|" + (valor.indexOf(caracter)));
                if (position < (valor.indexOf(caracter))) {

                } else if ((valor.indexOf(caracter) != -1) && (valor.substring(valor.indexOf(caracter), valor.indexOf(caracter).length).length > pLongitud)) {
                    event.preventDefault();
                }

                //Validar el punto / coma
                if ((valor.indexOf(caracter) != -1) && e == caracter) {
                    event.preventDefault();
                }

                //Validar el negativo
                if ((valor.indexOf('-') != -1) && e == '-') {
                    event.preventDefault();
                }
            }
        });
    }
})(jQuery);
/***********************************************************************
 * funciones Utilitarias
 * Version 2
 * Obtener Posicion de Cursor, Obtener Trama JSON, 
 * Activar Linea de Tabla
 **********************************************************************/
(function (a) {
    $.fn.fn_util_obtenerPosicionCursor = function () {
        var el = $(this).get(0);
        var pos = 0;
        if ('selectionStart' in el) {
            pos = el.selectionStart;
        } else if ('selection' in document) {
            el.focus();
            var Sel = document.selection.createRange();
            var SelLength = document.selection.createRange().text.length;
            Sel.moveStart('character', -el.value.length);
            pos = Sel.text.length - SelLength;
        }
        return pos;
    }
})(jQuery);


//**********************************************************************
// Nombre: fn_util_ValidaMonto
//**********************************************************************
function fn_util_ValidaMonto(pstrMonto, pintDecimales) {
    var strMonto = String(pstrMonto);
    if ($.trim(strMonto) == "") strMonto = "0";

    $('<input>').attr({
        type: 'hidden',
        id: 'hddUtilMonto',
        name: 'hddUtilMonto'
    }).appendTo('body');

    $("#hddUtilMonto").val($.number(pstrMonto, pintDecimales));
    return $("#hddUtilMonto").val();
}


/***********************************************************************
 * jQuery fn_util_validaCantidadTexto function
 * Version 2
 * Muestra cantidad de caracteres de un input o TextArea 
 **********************************************************************/
(function (a) {
    a.fn.fn_util_validaCantidadTexto = function (sTexto) {
        var id = jQuery(this).attr("id");

        if ($("#spCont_" + id).length == 0) {

            var nMaxLenght = jQuery(this).attr("maxlength");
            $("#" + id).parent().append("<span id='spCont_" + id + "' style='color:#AAA;font-size:10px !important;font-weight:normal !important;'>( 0 / " + nMaxLenght + " )</span>");

            var vValue = jQuery(this).val();
            var nCantidadTexto = vValue.length;
            a(this).on({
                keyup: function (a) {
                    vValue = jQuery(this).val();
                    nCantidadTexto = vValue.length;
                    $("#spCont_" + id).html("( " + nCantidadTexto + " / " + nMaxLenght + " )");
                },
                focusout: function (a) {

                }
            })

        }
    }
})(jQuery);

//*******************************************************
// FormatDates
//*******************************************************
function FormatDates(fecha) {
    var date = new Date(parseInt(fecha.substr(6)));
    var displayDate = $.datepicker.formatDate("dd/mm/yy", date);
    return displayDate;
}


//**********************************************************************
// Nombre: fn_util_RedondearDecimales
//**********************************************************************
function fn_util_RedondearDecimales(cantidad, decimales) {
	var val = parseFloat(cantidad);
	if (isNaN(val)) { return "0.00"; }
	val = (parseFloat(cantidad)).toFixed(decimales);
	return val;
}


//**********************************************************************
// Nombre: fn_util_CheckDate
//**********************************************************************
function fn_util_CheckDate(fecha) {
    var err = 0
    if (fecha.length != 10) err = 1
    dia = fecha.substring(0, 2) //dia
    slash1 = fecha.substring(2, 3) // '/'
    mes = fecha.substring(3, 5) //mes
    slash2 = fecha.substring(5, 6) // '/'
    anho = fecha.substring(6, 10) //anho

    // chequeo de errores basicos
    if (dia < 1 || dia > 31) err = 1
    if (slash1 != '/') err = 1
    if (mes < 1 || mes > 12) err = 1
    if (slash1 == '/' && slash2 != '/') err = 1
    if (anho < 1000 || anho > 3000) err = 1

    // verificacion avanzada
    // meses con 30 dias
    if (mes == 4 || mes == 6 || mes == 9 || mes == 11) {
        if (dia == 31) err = 1
    }
    // febrero
    if (mes == 2) {
        var g = parseInt(anho / 4)
        if (isNaN(g)) {
            err = 1
        }
        if (dia > 29) err = 1
        if (dia == 29 && ((anho / 4) != parseInt(anho / 4))) err = 1
    }

    mes = mes - 1;
    var fecha = new Date(anho, mes, dia);
    if (anho != fecha.getFullYear() || mes != fecha.getMonth() || dia != fecha.getDate()) {
        err = 1;
    }

    if (err == 1) {
        return false
    } else {
        return true
    }
}

//**********************************************************************
// Nombre: fn_util_ComparaFecha
//**********************************************************************
function fn_util_ComparaFecha(Fecha1, Fecha2) {
    var oFechaIni = Fecha2.split('/');
    var oFechaFin = Fecha1.split('/');

    if (parseInt(oFechaIni[2], 10) > parseInt(oFechaFin[2], 10)) {
        return (true);
    } else {
        if (parseInt(oFechaIni[2], 10) == parseInt(oFechaFin[2], 10)) {
            if (parseInt(oFechaIni[1], 10) > parseInt(oFechaFin[1], 10)) {
                return (true);
            }
            if (parseInt(oFechaIni[1], 10) == parseInt(oFechaFin[1], 10)) {
                if (parseInt(oFechaIni[0], 10) > parseInt(oFechaFin[0], 10)) {
                    return (true);
                } else {
                    return (false);
                }
            } else {
                return (false);
            }
        } else {
            return (false);
        }
    }
}

//**********************************************************************
// Nombre: fn_mdl_iframe
// Funcion: Abre un modal con una URL (IFRAME)
//**********************************************************************
function fn_util_obtieneNroPagina(iDisplayStart, iDisplayLength) {
    var start = (iDisplayStart == 0 ? 1 : iDisplayStart);
    return (start / iDisplayLength) + 1;
}


//**********************************************************************
// Nombre: fn_util_LineaDatatable
// Pinta la lina del datatable
//**********************************************************************
function fn_util_LineaDatatable(poTable) {
    $(poTable + ' tbody').on('click', 'tr', function () {
        if ($(this).hasClass('row_selected')) {
            //$(this).removeClass('row_selected');
        } else {
            var odtableAyu = $(poTable).dataTable();
            odtableAyu.$('tr.row_selected').removeClass('row_selected');
            $(this).addClass('row_selected');
        }
    });
}


//**********************************************************************
// Nombre: fn_util_ObtenerNumeroFila
// Obtienen el número de Fila seleccionado
//**********************************************************************
function fn_util_ObtenerNumeroFila(poTable) {
    var aReturn = new Array();
    var aTrs = poTable.fnGetNodes();

    for (var i = 0; i < aTrs.length; i++) {
        if ($(aTrs[i]).hasClass('row_selected')) {
            aReturn.push(aTrs[i]);
        }
    }
    return aReturn;
}


//**********************************************************************
// Nombre: fn_util_ConvertirFecha
// Convierte Fecha JSON
//**********************************************************************
function fn_util_ConvertirFecha(psFecha) {
    var date = '';
    if (psFecha != '') {
        var iNumero = parseInt(psFecha.replace(/[^0-9]/g, ''));

        var fecha = new Date(iNumero);
        var day = fecha.getDate();
        var month = fecha.getMonth() + 1;
        var year = fecha.getFullYear();
        if (day < 10) {
            day = "0" + day;
        }
        if (month < 10) {
            month = "0" + month;
        }

        date = day + "/" + month + "/" + year;
    }
    return date;
}


//**********************************************************************
// Nombre: fn_util_CrearInputGrilla
// Crea INPUT grilla:  
//**********************************************************************
function fn_util_CrearInputGrilla(pType, pName, pId, pValue, pOnclick, pClass, pStyle, pMaxlength, pWidth, pOtro) {
    var vInput = "";

    vInput = "<input ";
    vInput += "type=\"" + pType + "\" ";
    vInput += "name=\"" + pName + "\" ";
    vInput += "id=\"" + pId + "\" ";
    if (pValue != "") vInput += "value=\"" + pValue + "\" ";
    if (pOnclick != "") vInput += "onclick=\"" + pOnclick + "\" ";
    if (pClass != "") vInput += "class=\"" + pClass + "\" ";
    if (pStyle != "") vInput += "style=\"" + pStyle + "\" ";
    if (pMaxlength != "") vInput += "maxlength=\"" + pMaxlength + "\" ";
    if (pWidth != "") vInput += "width=\"" + pWidth + "\" ";
    if (pOtro != "") vInput += "" + pOtro + " ";
    vInput += "/>";

    return vInput;
}


//**********************************************************************
// Nombre: fn_util_CrearComboGrilla
// Crea INPUT grilla:  
//**********************************************************************
function fn_util_CrearComboGrilla(pName, pId, pOpciones, pOnclick, pClass, pStyle, pOtro) {
    var vInput = "";

    vInput = "<select ";
    vInput += "name=\"" + pName + "\" ";
    vInput += "id=\"" + pId + "\" ";
    if (pOnclick != "") vInput += "onclick=\"" + pOnclick + "\" ";
    if (pClass != "") vInput += "class=\"" + pClass + "\" ";
    if (pStyle != "") vInput += "style=\"" + pStyle + "\" ";
    if (pOtro != "") vInput += "" + pOtro + " ";
    vInput += "/>";
    vInput += "" + pOpciones + "";
    vInput += "</select>";

    return vInput;
}


//**********************************************************************
// Nombre: fn_Ordenar_ColumnaDatatable
// Función:  Ordenar Columnas del datatble según tamaño de la pantalla
// Creador: Cristopher Juan Greta Quispe
//**********************************************************************
function fn_Ordenar_ColumnaDatatable(poTable) {
    setTimeout(function () {
        poTable.fnAdjustColumnSizing();
    }, 10);
}


//**********************************************************************
// Nombre: fn_Llenar_Combo
// Función:  Llenar Combobox del Datatable
// Creador: Cristopher Juan Greta Quispe
//**********************************************************************
function fn_util_CrearSelect(pName, pId, pClass, pStyle, pLista, pCodigo, pValor, pData, pTipo, pOtro) {
    var strHtml = "<center><select id='" + pId + "' name='" + pName + "'" +
                    "style='" + pStyle + "'  class='" + pClass + "' " + pOtro + " >";

    $.each(pLista, function () {
        var sTexto = '';
        if (pTipo == 1) {
            sTexto = this[pValor];
        } else if (pTipo == 2) {
            sTexto = this[pCodigo] + " - " + this[pValor];
        }

        if (this[pCodigo] == pData) {
            strHtml = strHtml + '<option value="' + this[pCodigo] + '" selected="selected" >' + sTexto + '</option>';
        } else {
            strHtml = strHtml + '<option value="' + this[pCodigo] + '">' + sTexto + '</option>';
        }
    });

    strHtml = strHtml + "</select></center>";
    return strHtml;
}

function fn_Llenar_Combo(pNombre, pLista, pCodigo, pValor, data, pAtributos) {
    var strHtml = "<center><select id='" + pNombre + "' class='css_campos' " + pAtributos + ">";
    $.each(pLista, function () {
        if (this[pCodigo] == data) {
            strHtml = strHtml + '<option value="' + this[pCodigo] + '" selected="selected" >' + this[pValor] + '</option>';
        } else {
            strHtml = strHtml + '<option value="' + this[pCodigo] + '">' + this[pValor] + '</option>';
        }
    });
    strHtml = strHtml + "</select></center>";
    return strHtml;
}

function fn_Llenar_ComboConCodigo(pNombre, pLista, pCodigo, pValor, data, pAtributos) {
    var strHtml = " <select id='" + pNombre + "' class='css_campos' " + pAtributos + ">";
    $.each(pLista, function () {
        if (this[pCodigo] == data) {
            strHtml = strHtml + '<option value="' + this[pCodigo] + '" selected="selected" >' + this[pCodigo] + " - " + this[pValor] + '</option>';
        } else {
            strHtml = strHtml + '<option value="' + this[pCodigo] + '">' + this[pCodigo] + " - " + this[pValor] + '</option>';
        }
    });
    strHtml = strHtml + "</select>";
    return strHtml;
}

function fn_ObtenerUsuario() {
    return $.trim($("#hdNombreUsuario").val());
}

//**********************************************************************
// Nombre: fn_util_CrearInputCheckbox
// Función:  Crear Input Checkbox
// Creador: Cristopher Juan Greta Quispe
//**********************************************************************
function fn_util_CrearInputCheckbox(pName, pId, pClass, pStyle, pCodigo, pValor, pCorrecto, pOtro) {
    var strHtml = '<center>';
    if (pValor == pCorrecto) {
        strHtml = strHtml + "<input id='" + pId + "' name='" + pName + "' type='checkbox' " +
            "style='" + pStyle + "'  class='" + pClass + "' value='" + pCodigo +
            "' checked " + pOtro + "  />";
    } else {
        strHtml = strHtml + "<input id='" + pId + "' name='" + pName + "' type='checkbox' " +
          "style='" + pStyle + "'  class='" + pClass + "' value='" + pCodigo +
          "' " + pOtro + "  />";
        //strHtml = strHtml + "<input id='" + pId + "' name='" + pName + "' type='checkbox' style='width:80px' value='" + row.iIndicadorCuentaMovimiento + "' disabled />";
    }
    strHtml = strHtml + "</center>";
    return strHtml;
}

function ValidarUnSoloCheck(poObjeto, psNombre) {
    var sNombre = document.getElementsByName(psNombre);
    for (var i = 0; i < sNombre.length; i++) {
        if (poObjeto != sNombre[i]) sNombre[i].checked = false;
    }
}

function fn_Submit(sRuta) {
	$("#frmAction").attr('action', VG_RUTA_SERVIDOR+sRuta);
	$("#frmAction").attr('method', 'post');
	$("#frmAction").submit();
}

function fnAbrirModal(title, htmlContent, btnArray, bClose, bCenter) {
    var sTitle = "Pantalla Modal";
    if (title != "") {
        sTitle = title;
    }
    $("#dialog-form").html(htmlContent);
    $("#dialog-form").dialog({
        title: sTitle,
        modal: true,
        draggable: false,
        resizable: false,
        width: 'auto',
        height: 'auto',
        dialogClass: 'no-close',
        open: function (event, ui) {
            if (bCenter == false) {
                $(this).closest('.ui-dialog').find('.ui-dialog-buttonset').css("text-align", "center").css("float", "none");
            }
            if (bClose == false) {
                $(this).closest('.ui-dialog').find('.ui-dialog-titlebar-close').hide();
            }
        },
        buttons: btnArray,
        beforeClose: function () {
            $(this).html("");
            $(this).dialog('destroy');
        }
    });
}

//**********************************************
// Nombre  : fn_util_validarCorreo.
// Creador : Alexis Llanco Flores
// Función : Verifica si la cadena enviada como parámetro tiene un formato de correo válido.
//**********************************************
function fn_util_validarCorreo(psCorreo) {
    var regexCorreo = new RegExp(/^[+a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/i);
    return regexCorreo.test(psCorreo);    
}

/*??????????????????*/
function fn_util_ActualizaChosen(pId) {
    $("#" + pId).trigger("chosen:updated");
}
/*??????????????????*/

function fn_util_seteaBotonHabilitado(sIdInput) {
    $(sIdInput).addClass('css_boton').removeClass('css_boton_deshabilitado');
    $(sIdInput).attr("disabled", false)
}
//**********************************************
// Nombre  : fn_util_SeparadorMilesDecimales
// Creador : Jose Luis Quispe Bonifacio
// Función : Separador miles y decimales.
//**********************************************
function fn_util_SeparadorMilesDecimales(sNumero, iDecimales, cSeparadorDecimal, cSeparadorMiles) {
    sNumero = parseFloat(sNumero);
    if (isNaN(sNumero)) {
        return "";
    }

    if (iDecimales !== undefined) {
        // Redondeamos
        sNumero = sNumero.toFixed(iDecimales);
    }

    // Convertimos el punto en separador_decimal
    sNumero = sNumero.toString().replace(".", cSeparadorDecimal !== undefined ? cSeparadorDecimal : ",");

    if (cSeparadorMiles) {
        // Añadimos los separadores de miles
        var reMiles = new RegExp("(-?[0-9]+)([0-9]{3})");
        while (reMiles.test(sNumero)) {
            sNumero = sNumero.replace(reMiles, "$1" + cSeparadorMiles + "$2");
        }
    }

    return sNumero;
}
