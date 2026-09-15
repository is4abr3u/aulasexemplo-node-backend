# SOBRE O SERVICE 
 - Esse arquivo serve para definir bem as camadas, para processar o codigo por partes

 - operaçoes assíncronas, indica quais os proximos serviçoes que sao ultilizados 

# SOBRE O CONTROLLER
 - Recebebimento e saida das info 

 - Entra pelo index, vai pro router, vai pro controller, vai rpo service e depois vai pro repository

 - O controller sempre tem como parametro req e res 

 - Nova forma de exportar -> export default new ControllerCarro()

 - Interage com o services 

 - EXECUTADO QUANDO O CLIENTE FAZ UMA REQUISIÇÃO, por isso não tem constructor()

 # MIDDLEWARE
 - Funçoes de pré e pós processamento, pra nao deixar nada de errado chegar no controlller

 - credencial que vai no meio do endpoint e da função 
 - rota de login, ou criar conta noa tem middleware
 - para isso: npm

 # MODELS 
 - Estrutura de dados que vai ser usada para interagir com o banco de dados 

 - EXECUTADO AO INICIALIZAR A APLICAÇÃO, por isso tem constructor()


 # REPOSITORY 
 - Não sao banco de dados
 - manipula os valores do banco, intermediario(manipulador), pega infos que o cliente passou e manda para o banco  

 # CONFIG- DATABASE
 - "./config/database" serve para realizar a configuração do banco de dados 
 - EXECUTADO AO INICIALIZAR A APLICAÇÃO, por isso tem constructor()

 ## FORCE: FALSE/TRUE (LOCALIZADO NO INDEX.JS)
 - force: false -> deixa salvo o teu banco 
 - force: true -> manda o teu banco pro espaço (usado quando voce quer resetar o banco de dados)

 # Async e await 
 - Async simboliza que a função retorna uma "promessa" 
