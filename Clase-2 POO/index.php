<?php 
    /* 
    POO = Una forma (paradigma) de programar
    La idea principal es organizar el codigo alrededor de objetos

    Cada objeto tendra 2 piezas de informacion:
        - propiedades: los datos asociados a ese objeto, ej: nombre, edad, precio, descuento
        - metodos: Las acciones disponibles para ese objeto, ej: una persona corre, salta, come. Un producto calculaDescuento, aplicaIva, aumentaDePrecio

    Ventaja?
        - La rubustez/estructura de un codigo con POO
        - La mayoria de frameworks como laravel, symfony, codeigniter utilizan conceptos de POO
    */

    /* 
    Clases e instancias
    Las clases permiten definir un molde/plantilla de que forma sera una instancia
    EJ: 
    - Una clase define que una Bicicleta es un objeto cuyas propiedades son: 
        - marca
        - rodado
        - fecha_fabricacion
    - Un objeto que tiene marca: BMX, rodado: 28 y fecha_fabricacion: 2008 entonces es una instancia de la clase bicicleta

    Una instancia tecnicamente hablando es la invocacion de una clase, osea cuando un objeto se crea a partir de una clase, a este objeto le decimos instancia
    */

    /* 
    Class
        propiedades: 
            - public: Propiedades leibles y modificables desde cualquier lado
            - protected: Propiedades accesibles desde dentro de la clase 
            - private: Propiedades accesibles dentro de la misma clase que declaro ese objeto
        Metodos:
            Las funciones/acciones que podemos hacer dentro de una clase, definen el COMPORTAMIENTO de un objeto

        $this llamado desde dentro de un metodo es una referencia del objeto que invoco el metodo
        
    */
    class Auto {
        public $marca;
        public $color = 'Gris'; //Valor por defecto
    }
    
    /* las instancias */
    $auto_1 = new Auto();
    $auto_1->marca = 'Toyota';
    $auto_1->color = 'Rojo';

    $auto_2 = new Auto();

    var_dump($auto_1);
    var_dump($auto_2);

    class CuentaBancaria {
        public $titular;
        private $saldo = 0;

        public function depositar($monto){
            if($monto > 0){
                $nuevo_monto = $this->saldo + $monto;
                $this->saldo = $nuevo_monto;
            }
        }

        public function verSaldo(){

        }
    }

    $cuenta_1 = new CuentaBancaria();
    $cuenta_1->titular = 'Julieta';
    $cuenta_1->depositar(600);

    $cuenta_2 = new CuentaBancaria();
    $cuenta_2->titular = 'Pepe';
    echo $cuenta_2->titular;
    $cuenta_2->depositar(200);
    $cuenta_2->depositar(200);
?>

<!-- 
saltar()
empezarPartida()

class Autos (kilometraje)

-->