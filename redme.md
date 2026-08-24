# SOBRE O SERVICE 
 - Esse arquivo serve para definir bem as camadas, para processar o codigo por partes

 - operaçoes assíncronas, indica quais os proximos serviçoes que sao ultilizados 

# SOBRE O CONTROLLER
 - Recebebimento e saida das info 

 - Entra pelo index, vai pro router, vai pro controller, vai rpo service e depois vai pro repository

 - O controller sempre tem como parametro req e res 

 - Nova forma de exportar -> export default new ControllerCarro()

 - Interage com o services 

 # MIDDLEWARE
 - Funçoes de pré e pós processamento, pra nao deixar nada de errado chegar no controlller

 # MODELS 
 - Estrutura de dados que vai ser usada para interagir com o banco de dados 

 # REPOSITORY 
 - Não sao banco de dados