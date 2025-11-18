<?php

require_once "dados-conexao.inc.php"; 
require_once "conectar.inc.php";   
require_once "abrir-banco.inc.php"; 
require_once "definir-utf8.inc.php"; 


header('Content-Type: application/json');

$sql = "SELECT id, marca, modelo, placa FROM $nomeDaTabelaVeiculo ORDER BY id ASC";

$resultado = $conexao->query($sql);

$veiculos = array();


if ($resultado && $resultado->num_rows > 0) {
    while ($linha = $resultado->fetch_assoc()) {
        $veiculos[] = $linha;
    }
} 

echo json_encode($veiculos);


require_once "desconectar.inc.php";
?>