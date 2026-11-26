<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Mi primera pagina con PHP</h1>
    <?php 
        echo "<p>Hola mundo desde el servidor</p>";
        $esDeDia = true;
        $esDeNoche = !$esDeDia;


        /* Declarar una funcion */
        function calcularIva($precio){
            $iva = $precio * 0.21;
            return $iva;
        }


        //Invocar la funcion
        /* 
        Una funcion al invocarla / llamarla le vas a dar los valores de sus parametros, y cuando esta se termine de resolver ahi podras obtener su retorno
        */
        $precio = 2000;
        $iva_resultante = calcularIva($precio);

        if($iva_resultante > 0){
            echo 'El precio del iva de $' . $precio . ' ARS es de $' . $iva_resultante . ' ARS';
        }
        else{
            echo 'El iva no es relevante.';
        }

        
    ?>
</body>
</html>