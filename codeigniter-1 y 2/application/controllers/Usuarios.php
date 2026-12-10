<?php 
defined('BASEPATH') OR exit('No direct script access allowed');
class Usuarios extends CI_Controller{
    public function __construct(){
        parent::__construct();
        $this->load->model('Usuario_model');
        $this->load->library('form_validation');
    }


    /* El controlador que se activara al entrar a la ruta de este controlador */
    public function index (){
        
        //Busco los usuarios
        //Los guardo en una variable llamado datos
        $datos['usuarios'] = $this->Usuario_model->obtener_todos();

        //Cargamos la vista de usuarios y le pasamos la lista de usuarios obtenida a travez del modelo
        $this->load->view('usuarios_vista', $datos);
    }


    //Se va a ejecutar cuando se haga un post /usuarios/guardar
    public function guardar (){
        //Reglas de validacion: mail y nombre obligatorios
        $this->form_validation->set_rules('nombre', 'Nombre', 'required|trim|max_length[100]');
        $this->form_validation->set_rules('email', 'Email', 'required|trim|valid_email|max_length[150]' );


        /* Si algun campo falla mostramos la vista index */
        if($this->form_validation->run() === false){
            $this->index();
            return;
        }

        $nuevo_usuario = array(
            'email' => $this->input->post('email', TRUE),
            'nombre' => $this->input->post('nombre', TRUE)
        );

        $this->Usuario_model->insertar($nuevo_usuario);

        $this->session->set_flashdata('mensaje', 'usuario guardado correctamente.');
        redirect('usuarios');
    
    }
}