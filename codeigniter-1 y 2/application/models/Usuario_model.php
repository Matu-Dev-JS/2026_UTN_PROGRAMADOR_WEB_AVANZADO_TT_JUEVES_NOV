<?php 
    
    class Usuario_model extends CI_Model {

        public function obtener_todos (){
            $this->db->order_by('id', 'DESC');
            return $this->db->get('usuarios')->result();
        }

        public function insertar ($datos){
            return $this->db->insert('usuarios', $datos);
        }
    }


