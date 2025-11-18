<?php
 
 $marca  = $_POST["marca"];
 $modelo = $_POST["modelo"];
 $placa = $_POST["placa"];
 
 
 $sql = "INSERT $nomeDaTabelaVeiculo VALUES (null, '$marca', '$modelo' , '$placa')";

 $conexao->query($sql);

 echo "<p> Dados do veiculo cadastrado com sucesso. </p>";