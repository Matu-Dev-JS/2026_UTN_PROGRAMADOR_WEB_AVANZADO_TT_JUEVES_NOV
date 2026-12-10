<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subida de usuarios con codeigniter</title>
</head>
<body>
    <h1>Alta de usuario</h1>
    <form action="<?php echo site_url('usuarios/guardar'); ?>" method="POST">
        <div>
            <label for="nombre">Ingresa el nombre:</label>
            <input 
                name="nombre" 
                id="nombre"
            >
        </div>
        <div>
            <label for="email">Ingresa el email:</label>
            <input 
                name="email" 
                id="email"
            >
        </div>
        <button type="submit">Dar de alta</button>
    </form>

    <?php echo validation_errors('<p>', '</p>'); ?>

    <?php if($this->session->flashdata('mensaje')):?>
        <p><?php echo$this->session->flashdata('mensaje')?></p>
    <?php endif; ?>

    <h2>Usuarios guardados:</h2>
    <table border="1" cellpadding="6" cellspacing="0">
        <thead>
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Fecha de subida</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach($usuarios as $usuario):  ?>
                <tr>
                    <td><?php echo $usuario->id; ?></td>
                    <td><?php echo $usuario->nombre; ?></td>
                    <td><?php echo $usuario->email; ?></td>
                    <td><?php echo $usuario->fecha_subida; ?></td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>